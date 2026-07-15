// @reloop/ui — DataTable component (stub, MUI-backed implementation pending)

import type { ReactNode } from 'react';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  render?: (row: T) => ReactNode;
  width?: number | string;
  align?: 'left' | 'center' | 'right';
  sortable?: boolean;
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  data: T[];
  rowKey: (row: T) => string;
  loading?: boolean;
  emptyState?: ReactNode;
  onRowClick?: (row: T) => void;
  className?: string;
}

export function DataTable<T>({
  columns,
  data,
  rowKey,
  loading = false,
  emptyState,
  onRowClick,
  className,
}: DataTableProps<T>) {
  // TODO: implement with MUI Table + sorting/selection support.
  return null as unknown as JSX.Element;
}
