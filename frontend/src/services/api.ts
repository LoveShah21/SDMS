import axios from 'axios';

// Use relative URL to leverage Next.js proxy
const API_BASE_URL = '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export interface TableMetadata {
  tableName: string;
  tableType: string;
  columns: ColumnMetadata[];
  primaryKeys: string[];
  foreignKeys: ForeignKeyMetadata[];
}

export interface ColumnMetadata {
  columnName: string;
  dataType: string;
  nullable: boolean;
  defaultValue: string;
  isPrimaryKey: boolean;
  isForeignKey: boolean;
  columnSize: number;
  decimalDigits: number;
}

export interface ForeignKeyMetadata {
  columnName: string;
  referencedTable: string;
  referencedColumn: string;
  constraintName: string;
}

export interface QueryResponse {
  success: boolean;
  message: string;
  data: any[];
  columns: string[];
  rowCount: number;
  executionTime: number;
}

export interface QueryRequest {
  sql: string;
  parameters?: any[];
}

export const apiService = {
  // Schema operations
  getTables: () => api.get<TableMetadata[]>('/schema/tables'),
  getTableColumns: (tableName: string) => api.get<ColumnMetadata[]>(`/schema/${tableName}/columns`),

  // DML operations
  getTableData: (tableName: string, page = 0, size = 10, sortBy?: string, sortDir = 'ASC') => 
    api.get(`/dml/${tableName}`, { params: { page, size, sortBy, sortDir } }),
  insertRecord: (tableName: string, data: Record<string, any>) => 
    api.post<QueryResponse>(`/dml/${tableName}/insert`, data),
  updateRecord: (tableName: string, id: string, data: Record<string, any>) => 
    api.put<QueryResponse>(`/dml/${tableName}/update/${id}`, data),
  deleteRecord: (tableName: string, id: string) => 
    api.delete<QueryResponse>(`/dml/${tableName}/delete/${id}`),

  // DDL operations
  createTable: (sql: string) => 
    api.post<QueryResponse>('/ddl/create-table', { sql }),
  alterTable: (sql: string) => 
    api.post<QueryResponse>('/ddl/alter-table', { sql }),
  dropTable: (sql: string) => 
    api.post<QueryResponse>('/ddl/drop-table', { sql }),
  createIndex: (sql: string) => 
    api.post<QueryResponse>('/ddl/create-index', { sql }),
  dropIndex: (sql: string) => 
    api.post<QueryResponse>('/ddl/drop-index', { sql }),

  // Raw query execution
  executeQuery: (request: QueryRequest) => 
    api.post<QueryResponse>('/query/execute', request),
};

export default api;