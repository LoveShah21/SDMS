"use client";

import { useState } from "react";
import { apiService, QueryResponse } from "@/services/api";
import toast from "react-hot-toast";

export default function SQLConsole() {
  const [sql, setSql] = useState("");
  const [result, setResult] = useState<QueryResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<string[]>([]);

  const executeQuery = async () => {
    if (!sql.trim()) {
      toast.error("Please enter a SQL query");
      return;
    }

    setLoading(true);
    try {
      const response = await apiService.executeQuery({ sql });
      setResult(response.data);

      if (response.data.success) {
        toast.success("Query executed successfully");
        setHistory((prev) => [sql, ...prev.slice(0, 9)]); // Keep last 10 queries
      } else {
        toast.error(response.data.message);
      }
    } catch (error: any) {
      toast.error("Failed to execute query");
      setResult({
        success: false,
        message: error.response?.data?.message || "Unknown error",
        data: [],
        columns: [],
        rowCount: 0,
        executionTime: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  const loadFromHistory = (query: string) => {
    setSql(query);
  };

  const clearConsole = () => {
    setSql("");
    setResult(null);
  };

  return (
    <div className="h-full flex flex-col font-fix">
      <div className="flex-shrink-0 p-6 pb-4">
        <h2 className="text-2xl font-bold mb-2 text-gray-900">SQL Console</h2>
        <p className="text-gray-600 font-medium">
          Execute SQL queries against your database
        </p>
      </div>

      <div className="flex-1 flex gap-6 min-h-0 px-6">
        {/* Query Input */}
        <div className="flex-1 flex flex-col min-h-0">
          <div className="flex-shrink-0 mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              SQL Query
            </label>
            <textarea
              value={sql}
              onChange={(e) => setSql(e.target.value)}
              className="w-full h-40 p-3 border border-gray-300 rounded-lg font-mono text-sm resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your SQL query here..."
            />
          </div>

          <div className="flex-shrink-0 flex gap-2 mb-4">
            <button
              onClick={executeQuery}
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Executing..." : "Execute Query"}
            </button>
            <button
              onClick={clearConsole}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
            >
              Clear
            </button>
          </div>

          {/* Results */}
          <div className="flex-1 flex flex-col min-h-0">
            <h3 className="text-lg font-semibold mb-3 text-gray-900 flex-shrink-0">
              Results
            </h3>
            <div className="flex-1 border border-gray-200 rounded-lg overflow-hidden">
              {result ? (
                <div className="h-full flex flex-col">
                  <div
                    className={`flex-shrink-0 p-3 text-sm ${
                      result.success
                        ? "bg-green-50 text-green-800"
                        : "bg-red-50 text-red-800"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{result.message}</span>
                      <span className="text-xs font-medium">
                        {result.rowCount} rows • {result.executionTime}ms
                      </span>
                    </div>
                  </div>

                  {result.success && result.data && result.data.length > 0 && (
                    <div className="flex-1 overflow-auto">
                      <table className="min-w-full table-auto">
                        <thead className="bg-gray-50 sticky top-0 z-10">
                          <tr>
                            {result.columns?.map((column) => (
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
                          {result.data.map((row, index) => (
                            <tr
                              key={index}
                              className={`${
                                index % 2 === 0 ? "bg-white" : "bg-gray-50"
                              } hover:bg-blue-50 transition-colors`}
                            >
                              {result.columns?.map((column) => (
                                <td
                                  key={column}
                                  className="px-3 py-2 text-sm text-gray-900 border-b border-gray-100"
                                  title={
                                    row[column] !== null
                                      ? String(row[column])
                                      : "NULL"
                                  }
                                >
                                  {row[column] !== null ? (
                                    String(row[column])
                                  ) : (
                                    <span className="text-gray-400 italic">
                                      NULL
                                    </span>
                                  )}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-500 font-medium">
                  Execute a query to see results
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Query History */}
        <div className="w-80 flex flex-col min-h-0">
          <h3 className="text-lg font-semibold mb-3 text-gray-900 flex-shrink-0">
            Query History
          </h3>
          <div className="flex-1 overflow-auto space-y-2">
            {history.map((query, index) => (
              <div
                key={index}
                className="p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
                onClick={() => loadFromHistory(query)}
              >
                <div className="text-sm font-mono text-gray-600 truncate">
                  {query}
                </div>
              </div>
            ))}
            {history.length === 0 && (
              <div className="text-gray-500 text-sm font-medium">
                No query history
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
