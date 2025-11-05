"use client";

import { useState } from "react";
import { apiService } from "@/services/api";
import toast from "react-hot-toast";

export default function DDLOperations() {
  const [activeOperation, setActiveOperation] = useState<
    "create" | "alter" | "drop" | "index"
  >("create");
  const [sql, setSql] = useState("");
  const [loading, setLoading] = useState(false);

  const operations = [
    {
      id: "create",
      label: "Create Table",
      example:
        "CREATE TABLE example_table (\n  id SERIAL PRIMARY KEY,\n  name VARCHAR(100) NOT NULL,\n  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP\n);",
    },
    {
      id: "alter",
      label: "Alter Table",
      example: "ALTER TABLE example_table\nADD COLUMN email VARCHAR(255);",
    },
    {
      id: "drop",
      label: "Drop Table",
      example: "DROP TABLE IF EXISTS example_table;",
    },
    {
      id: "index",
      label: "Create Index",
      example: "CREATE INDEX idx_example_name\nON example_table (name);",
    },
  ];

  const executeOperation = async () => {
    if (!sql.trim()) {
      toast.error("Please enter a SQL statement");
      return;
    }

    setLoading(true);
    try {
      let response;
      switch (activeOperation) {
        case "create":
          response = await apiService.createTable(sql);
          break;
        case "alter":
          response = await apiService.alterTable(sql);
          break;
        case "drop":
          response = await apiService.dropTable(sql);
          break;
        case "index":
          response = await apiService.createIndex(sql);
          break;
        default:
          throw new Error("Unknown operation");
      }

      if (response.data.success) {
        toast.success("Operation completed successfully");
      } else {
        toast.error(response.data.message);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Operation failed");
    } finally {
      setLoading(false);
    }
  };

  const loadExample = () => {
    const operation = operations.find((op) => op.id === activeOperation);
    if (operation) {
      setSql(operation.example);
    }
  };

  return (
    <div className="h-full flex flex-col font-fix">
      <div className="flex-shrink-0 p-6 pb-4">
        <h2 className="text-2xl font-bold mb-2 text-gray-900">
          DDL Operations
        </h2>
        <p className="text-gray-600 font-medium">
          Create, alter, and manage database schema
        </p>
      </div>

      {/* Operation Tabs */}
      <div className="flex-shrink-0 px-6 pb-4">
        <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
          {operations.map((operation) => (
            <button
              key={operation.id}
              onClick={() => setActiveOperation(operation.id as any)}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                activeOperation === operation.id
                  ? "bg-white text-blue-700 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              {operation.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 flex flex-col min-h-0 px-6">
        <div className="flex-shrink-0 mb-4 flex justify-between items-center">
          <label className="block text-sm font-medium text-gray-700">
            SQL Statement
          </label>
          <button
            onClick={loadExample}
            className="text-sm text-blue-600 hover:text-blue-800 font-medium"
          >
            Load Example
          </button>
        </div>

        <textarea
          value={sql}
          onChange={(e) => setSql(e.target.value)}
          className="flex-1 p-3 border border-gray-300 rounded-lg font-mono text-sm resize-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Enter your DDL statement here..."
        />

        <div className="flex-shrink-0 mt-4 flex gap-2">
          <button
            onClick={executeOperation}
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Executing..." : "Execute"}
          </button>
          <button
            onClick={() => setSql("")}
            className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
          >
            Clear
          </button>
        </div>

        {/* Warning for destructive operations */}
        {(activeOperation === "drop" || activeOperation === "alter") && (
          <div className="flex-shrink-0 mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-yellow-400"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div className="ml-3">
                <h3 className="text-sm font-medium text-yellow-800">
                  Warning: Destructive Operation
                </h3>
                <div className="mt-2 text-sm text-yellow-700">
                  <p>
                    This operation may permanently modify or delete data. Please
                    review your statement carefully before executing.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
