import Navbar from '@/components/layout/Navbar';
import { fetchInvoices } from '@/lib/supabase/queries';
import InvoicesGrid from './InvoicesGrid';

interface InvoicesPageProps {
  searchParams: Promise<{
    sortField?: string;
    sortDir?: string;
    [key: string]: string | undefined;
  }>;
}

export default async function InvoicesPage({ searchParams }: InvoicesPageProps) {
  const params = await searchParams;

  const filters: Record<string, string> = {};
  for (const [key, value] of Object.entries(params)) {
    if (key.startsWith('filter_') && value) {
      filters[key.replace('filter_', '')] = value;
    }
  }

  const invoices = await fetchInvoices({
    sortField: params.sortField,
    sortDirection: params.sortDir as 'asc' | 'desc' | undefined,
    filters,
  });

  return (
    <div className="h-screen flex flex-col bg-gray-950">
      <Navbar />
      <main className="flex-1 p-6 flex flex-col min-h-0">
        <h1 className="text-xl font-bold text-white mb-4">Invoices</h1>
        <div className="flex-1 min-h-0">
          <InvoicesGrid rowData={invoices} />
        </div>
      </main>
    </div>
  );
}
