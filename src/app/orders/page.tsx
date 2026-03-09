import Navbar from '@/components/layout/Navbar';
import { fetchOrders } from '@/lib/supabase/queries';
import OrdersGrid from './OrdersGrid';

interface OrdersPageProps {
  searchParams: Promise<{
    sortField?: string;
    sortDir?: string;
    [key: string]: string | undefined;
  }>;
}

export default async function OrdersPage({ searchParams }: OrdersPageProps) {
  const params = await searchParams;

  const filters: Record<string, string> = {};
  for (const [key, value] of Object.entries(params)) {
    if (key.startsWith('filter_') && value) {
      filters[key.replace('filter_', '')] = value;
    }
  }

  const orders = await fetchOrders({
    sortField: params.sortField,
    sortDirection: params.sortDir as 'asc' | 'desc' | undefined,
    filters,
  });

  return (
    <div className="h-screen flex flex-col bg-gray-950">
      <Navbar />
      <main className="flex-1 p-6 flex flex-col min-h-0">
        <h1 className="text-xl font-bold text-white mb-4">Orders</h1>
        <div className="flex-1 min-h-0">
          <OrdersGrid rowData={orders} />
        </div>
      </main>
    </div>
  );
}
