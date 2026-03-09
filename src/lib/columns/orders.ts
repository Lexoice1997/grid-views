import { ColDef } from 'ag-grid-community';
import { Order } from '@/lib/types/database';
import StatusCell from '@/components/ag-grid-table/StatusCell';

export const ordersColumnDefs: ColDef<Order>[] = [
  {
    field: 'order_id',
    headerName: 'Order ID',
    filter: 'agTextColumnFilter',
    pinned: 'left',
    width: 130,
  },
  {
    field: 'customer_name',
    headerName: 'Customer Name',
    filter: 'agTextColumnFilter',
    width: 180,
  },
  {
    field: 'customer_phone',
    headerName: 'Phone',
    filter: 'agTextColumnFilter',
    width: 160,
    hide: true,
  },
  {
    field: 'order_date',
    headerName: 'Order Date',
    filter: 'agDateColumnFilter',
    width: 140,
  },
  {
    field: 'shipping_address',
    headerName: 'Shipping Address',
    filter: 'agTextColumnFilter',
    width: 220,
    hide: true,
  },
  {
    field: 'items_count',
    headerName: 'Items',
    filter: 'agNumberColumnFilter',
    width: 100,
  },
  {
    field: 'subtotal',
    headerName: 'Subtotal',
    filter: 'agNumberColumnFilter',
    width: 120,
    hide: true,
    valueFormatter: (p) => p.value != null ? `$${Number(p.value).toFixed(2)}` : '',
  },
  {
    field: 'shipping_cost',
    headerName: 'Shipping',
    filter: 'agNumberColumnFilter',
    width: 110,
    hide: true,
    valueFormatter: (p) => p.value != null ? `$${Number(p.value).toFixed(2)}` : '',
  },
  {
    field: 'discount',
    headerName: 'Discount',
    filter: 'agNumberColumnFilter',
    width: 110,
    hide: true,
    valueFormatter: (p) => p.value != null ? `${p.value}%` : '',
  },
  {
    field: 'total',
    headerName: 'Total',
    filter: 'agNumberColumnFilter',
    width: 120,
    valueFormatter: (p) => p.value != null ? `$${Number(p.value).toFixed(2)}` : '',
  },
  {
    field: 'status',
    headerName: 'Status',
    filter: 'agTextColumnFilter',
    width: 130,
    cellRenderer: StatusCell,
  },
  {
    field: 'tracking_number',
    headerName: 'Tracking',
    filter: 'agTextColumnFilter',
    width: 140,
  },
  {
    field: 'estimated_delivery',
    headerName: 'Est. Delivery',
    filter: 'agDateColumnFilter',
    width: 150,
    hide: true,
  },
];