'use client';

import AGGridTable from '@/components/ag-grid-table/AGGridTable';
import { ordersColumnDefs } from '@/lib/columns/orders';
import { Order } from '@/lib/types/database';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

interface OrdersGridProps {
  rowData: Order[];
}

export default function OrdersGrid({ rowData }: OrdersGridProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSortChanged = useCallback(
    (sortModel: Record<string, unknown>[]) => {
      const params = new URLSearchParams(searchParams.toString());
      if (sortModel.length > 0) {
        const firstSort = sortModel[0];
        params.set('sortField', firstSort.colId as string);
        params.set('sortDir', firstSort.sort as string);
      } else {
        params.delete('sortField');
        params.delete('sortDir');
      }
      router.push(`/orders?${params.toString()}`);
    },
    [router, searchParams]
  );

  const handleFilterChanged = useCallback(
    (filterModel: Record<string, unknown>) => {
      const params = new URLSearchParams(searchParams.toString());

      Array.from(params.keys()).forEach((key) => {
        if (key.startsWith('filter_')) params.delete(key);
      });

      for (const [field, model] of Object.entries(filterModel)) {
        const m = model as { filter?: string };
        if (m.filter) {
          params.set(`filter_${field}`, m.filter);
        }
      }
      router.push(`/orders?${params.toString()}`);
    },
    [router, searchParams]
  );

  return (
    <AGGridTable<Order>
      tableKey="orders"
      rowData={rowData}
      columnDefs={ordersColumnDefs}
      onSortChanged={handleSortChanged}
      onFilterChanged={handleFilterChanged}
    />
  );
}
