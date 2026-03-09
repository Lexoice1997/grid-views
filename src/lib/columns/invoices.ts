import { ColDef } from 'ag-grid-community';
import { Invoice } from '@/lib/types/database';
import StatusCell from '@/components/ag-grid-table/StatusCell';

export const invoicesColumnDefs: ColDef<Invoice>[] = [
  {
    field: 'invoice_id',
    headerName: 'Invoice ID',
    filter: 'agTextColumnFilter',
    pinned: 'left',
    width: 130,
  },
  {
    field: 'customer_name',
    headerName: 'Customer Name',
    filter: 'agTextColumnFilter',
    width: 200,
  },
  {
    field: 'customer_email',
    headerName: 'Email',
    filter: 'agTextColumnFilter',
    width: 200,
    hide: true,
  },
  {
    field: 'invoice_date',
    headerName: 'Invoice Date',
    filter: 'agDateColumnFilter',
    width: 140,
  },
  {
    field: 'due_date',
    headerName: 'Due Date',
    filter: 'agDateColumnFilter',
    width: 140,
  },
  {
    field: 'amount',
    headerName: 'Amount',
    filter: 'agNumberColumnFilter',
    width: 120,
    hide: true,
    valueFormatter: (p) => p.value != null ? `$${Number(p.value).toFixed(2)}` : '',
  },
  {
    field: 'tax',
    headerName: 'Tax',
    filter: 'agNumberColumnFilter',
    width: 100,
    hide: true,
    valueFormatter: (p) => p.value != null ? `${p.value}%` : '',
  },
  {
    field: 'total',
    headerName: 'Total',
    filter: 'agNumberColumnFilter',
    width: 130,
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
    field: 'payment_method',
    headerName: 'Payment Method',
    filter: 'agTextColumnFilter',
    width: 160,
    hide: true,
  },
  {
    field: 'notes',
    headerName: 'Notes',
    filter: 'agTextColumnFilter',
    width: 200,
    hide: true,
  },
];