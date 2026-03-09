import Navbar from '@/components/layout/Navbar';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

export default async function DashboardPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <main className="max-w-4xl mx-auto px-6 py-12">
        <h1 className="text-2xl font-bold text-white mb-2">Dashboard</h1>
        <p className="text-gray-400 mb-8">
          {user?.email}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/orders"
            className="p-6 bg-gray-900 border border-gray-800 rounded-xl hover:border-blue-500/50 transition-colors"
          >
            <h2 className="text-lg font-semibold text-white mb-1">Orders</h2>
            <p className="text-sm text-gray-400">Управление заказами</p>
          </Link>

          <Link
            href="/invoices"
            className="p-6 bg-gray-900 border border-gray-800 rounded-xl hover:border-blue-500/50 transition-colors"
          >
            <h2 className="text-lg font-semibold text-white mb-1">Invoices</h2>
            <p className="text-sm text-gray-400">Управление счетами</p>
          </Link>
        </div>
      </main>
    </div>
  );
}
