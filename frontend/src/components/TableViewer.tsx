"use client";

import { useEffect, useState } from "react";
import { apiService, TableMetadata } from "@/services/api";
import toast from "react-hot-toast";

interface TableViewerProps {
  selectedTable: string;
}

export default function TableViewer({ selectedTable }: TableViewerProps) {
  const [tables, setTables] = useState<TableMetadata[]>([]);
  const [tableData, setTableData] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [totalRows, setTotalRows] = useState(0);

  useEffect(() => {
    loadTables();
  }, []);

  useEffect(() => {
    if (selectedTable) {
      loadTableData();
    }
  }, [selectedTable, page]);

  const loadTables = async () => {
    try {
      const response = await apiService.getTables();
      setTables(response.data);
    } catch (error) {
      toast.error("Failed to load tables");
    }
  };

  const loadTableData = async () => {
    if (!selectedTable) return;

    setLoading(true);
    try {
      const response = await apiService.getTableData(selectedTable, page, 20);
      setTableData(response.data.data);
      setTotalPages(response.data.totalPages);
      setTotalRows(response.data.totalRows);
    } catch (error) {
      toast.error("Failed to load table data");
    } finally {
      setLoading(false);
    }
  };

  const selectedTableMetadata = tables.find(
    (t) => t.tableName === selectedTable
  );

  if (!selectedTable) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-6">Database Tables</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {tables.map((table) => (
            <div
              key={table.tableName}
              className="border rounded-lg p-4 hover:shadow-md transition-shadow"
            >
              <h3 className="font-semibold text-lg">{table.tableName}</h3>
              <p className="text-gray-600 text-sm">{table.tableType}</p>
              <p className="text-gray-500 text-xs mt-2">
                {table.columns?.length || 0} columns
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col font-fix">
      <div className="flex-shrink-0 p-6 pb-4">
        <h2 className="text-2xl font-bold text-gray-900">{selectedTable}</h2>
        <p className="text-gray-600 font-medium">
          {totalRows} rows • {selectedTableMetadata?.columns?.length || 0}{" "}
          columns
        </p>
      </div>

      {selectedTableMetadata && (
        <div className="flex-shrink-0 px-6 pb-4">
          <h3 className="text-lg font-semibold mb-3">Schema</h3>
          <div className="overflow-x-auto max-h-48">
            <table className="min-w-full border border-gray-200 rounded-lg">
              <thead className="bg-gray-50 sticky top-0">
                <tr>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                    Column
                  </th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                    Type
                  </th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                    Nullable
                  </th>
                  <th className="px-4 py-2 text-left text-sm font-medium text-gray-700">
                    Default
                  </th>
                </tr>
              </thead>
              <tbody>
                {selectedTableMetadata.columns.map((column, index) => (
                  <tr
                    key={column.columnName}
                    className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
                  >
                    <td className="px-4 py-2 text-sm font-medium">
                      {column.columnName}
                      {selectedTableMetadata.primaryKeys?.includes(
                        column.columnName
                      ) && (
                        <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
                          PK
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-600">
                      {column.dataType}
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-600">
                      {column.nullable ? "Yes" : "No"}
                    </td>
                    <td className="px-4 py-2 text-sm text-gray-600">
                      {column.defaultValue || "-"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <div className="flex-1 flex flex-col min-h-0 px-6">
        <h3 className="text-lg font-semibold mb-3 text-gray-900 flex-shrink-0">
          Data
        </h3>
        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-gray-500 font-medium">Loading...</div>
          </div>
        ) : (
          <>
            <div className="table-container flex-1">
              {tableData.length > 0 ? (
                <table className="min-w-full table-auto">
                  <thead className="bg-gray-50 sticky top-0 z-10">
                    <tr>
                      {Object.keys(tableData[0]).map((column) => (
                        <th
                          key={column}
                          className="px-3 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-b border-gray-200 bg-gray-50"
                        >
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {tableData.map((row, index) => (
                      <tr
                        key={index}
                        className={`${
                          index % 2 === 0 ? "bg-white" : "bg-gray-50"
                        } hover:bg-blue-50 transition-colors`}
                      >
                        {Object.values(row).map((value: any, cellIndex) => (
                          <td
                            key={cellIndex}
                            className="table-cell px-3 py-2 text-sm text-gray-900 border-b border-gray-100"
                            title={value !== null ? String(value) : "NULL"}
                          >
                            {value !== null ? (
                              String(value)
                            ) : (
                              <span className="text-gray-400 italic">NULL</span>
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className="p-8 text-center text-gray-500 font-medium">
                  No data found
                </div>
              )}
            </div>
          </>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex-shrink-0 p-6 pt-4">
          <div className="flex items-center justify-between bg-gray-50 px-4 py-3 rounded-lg border">
            <div className="text-sm font-medium text-gray-700">
              Page {page + 1} of {totalPages} • Showing {tableData.length} of{" "}
              {totalRows} rows
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setPage(Math.max(0, page - 1))}
                disabled={page === 0}
                className="px-4 py-2 text-sm font-medium border border-gray-300 rounded-md bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Previous
              </button>
              <button
                onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
                disabled={page >= totalPages - 1}
                className="px-4 py-2 text-sm font-medium border border-gray-300 rounded-md bg-white hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
