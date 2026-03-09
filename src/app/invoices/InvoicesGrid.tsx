'use client';

import AGGridTable from '@/components/ag-grid-table/AGGridTable';
import { invoicesColumnDefs } from '@/lib/columns/invoices';
import { Invoice } from '@/lib/types/database';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback } from 'react';

interface InvoicesGridProps {
  rowData: Invoice[];
}

export default function InvoicesGrid({ rowData }: InvoicesGridProps) {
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
      router.push(`/invoices?${params.toString()}`);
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
      router.push(`/invoices?${params.toString()}`);
    },
    [router, searchParams]
  );

  return (
    <AGGridTable<Invoice>
      tableKey="invoices"
      rowData={rowData}
      columnDefs={invoicesColumnDefs}
      onSortChanged={handleSortChanged}
      onFilterChanged={handleFilterChanged}
    />
  );
}
