import { createClient } from '@/lib/supabase/server';
import { Order, Invoice } from '@/lib/types/database';

interface FetchParams {
  sortField?: string;
  sortDirection?: 'asc' | 'desc';
  filters?: Record<string, string>;
}

export async function fetchOrders(params: FetchParams = {}): Promise<Order[]> {
  const supabase = await createClient();
  let query = supabase.from('orders').select('*');

  if (params.sortField) {
    query = query.order(params.sortField, {
      ascending: params.sortDirection !== 'desc',
    });
  } else {
    query = query.order('order_date', { ascending: false });
  }

  if (params.filters) {
    for (const [field, value] of Object.entries(params.filters)) {
      if (value) {
        query = query.ilike(field, `%${value}%`);
      }
    }
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data as Order[]) || [];
}

export async function fetchInvoices(params: FetchParams = {}): Promise<Invoice[]> {
  const supabase = await createClient();
  let query = supabase.from('invoices').select('*');

  if (params.sortField) {
    query = query.order(params.sortField, {
      ascending: params.sortDirection !== 'desc',
    });
  } else {
    query = query.order('invoice_date', { ascending: false });
  }

  if (params.filters) {
    for (const [field, value] of Object.entries(params.filters)) {
      if (value) {
        query = query.ilike(field, `%${value}%`);
      }
    }
  }

  const { data, error } = await query;
  if (error) throw error;
  return (data as Invoice[]) || [];
}