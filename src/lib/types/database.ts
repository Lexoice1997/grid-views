export interface Order {
  id: string;
  order_id: string;
  customer_name: string;
  customer_phone: string | null;
  order_date: string;
  shipping_address: string | null;
  items_count: number;
  subtotal: number;
  shipping_cost: number;
  discount: number;
  total: number;
  status: 'pending' | 'confirmed' | 'processing' | 'delivered';
  tracking_number: string | null;
  estimated_delivery: string | null;
}

export interface Invoice {
  id: string;
  invoice_id: string;
  customer_name: string;
  customer_email: string | null;
  invoice_date: string;
  due_date: string;
  amount: number;
  tax: number;
  total: number;
  status: 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';
  payment_method: string | null;
  notes: string | null;
}

export interface GridView {
  id: string;
  user_id: string;
  table_key: string;
  name: string;
  column_state: Record<string, unknown>[] | null;
  filter_model: Record<string, unknown> | null;
  sort_model: Record<string, unknown>[] | null;
  is_default: boolean;
  created_at: string;
  updated_at: string;
}