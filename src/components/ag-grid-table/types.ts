import { ColDef } from 'ag-grid-community';

export interface GridViewData {
  id: string;
  name: string;
  column_state: Record<string, unknown>[] | null;
  filter_model: Record<string, unknown> | null;
  sort_model: Record<string, unknown>[] | null;
  is_default: boolean;
}

export interface AGGridTableProps<T> {
  tableKey: string;
  rowData: T[];
  columnDefs: ColDef<T>[];
  onSortChanged?: (sortModel: Record<string, unknown>[]) => void;
  onFilterChanged?: (filterModel: Record<string, unknown>) => void;
}