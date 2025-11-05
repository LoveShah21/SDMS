"use client";

import { useState, useEffect } from "react";
import { apiService, TableMetadata } from "@/services/api";
import toast from "react-hot-toast";

interface DMLOperationsProps {
  selectedTable: string;
}

export default function DMLOperations({ selectedTable }: DMLOperationsProps) {
  const [activeOperation, setActiveOperation] = useState<
    "insert" | "update" | "delete"
  >("insert");
  const [tables, setTables] = useState<TableMetadata[]>([]);
  const [currentTable, setCurrentTable] = useState(selectedTable);
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [recordId, setRecordId] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadTables();
  }, []);

  useEffect(() => {
    if (selectedTable) {
      setCurrentTable(selectedTable);
      resetForm();
    }
  }, [selectedTable]);

  useEffect(() => {
    resetForm();
  }, [currentTable, activeOperation]);

  const loadTables = async () => {
    try {
      const response = await apiService.getTables();
      setTables(response.data);
    } catch (error) {
      toast.error("Failed to load tables");
    }
  };

  const resetForm = () => {
    setFormData({});
    setRecordId("");
  };

  const currentTableMetadata = tables.find((t) => t.tableName === currentTable);

  const handleInputChange = (columnName: string, value: any) => {
    setFormData((prev) => ({
      ...prev,
      [columnName]: value,
    }));
  };

  const executeOperation = async () => {
    if (!currentTable) {
      toast.error("Please select a table");
      return;
    }

    setLoading(true);
    try {
      let response;

      switch (activeOperation) {
        case "insert":
          if (Object.keys(formData).length === 0) {
            toast.error("Please fill in at least one field");
            return;
          }
          response = await apiService.insertRecord(currentTable, formData);
          break;

        case "update":
          if (!recordId) {
            toast.error("Please enter a record ID");
            return;
          }
          if (Object.keys(formData).length === 0) {
            toast.error("Please fill in at least one field to update");
            return;
          }
          response = await apiService.updateRecord(
            currentTable,
            recordId,
            formData
          );
          break;

        case "delete":
          if (!recordId) {
            toast.error("Please enter a record ID");
            return;
          }
          response = await apiService.deleteRecord(currentTable, recordId);
          break;

        default:
          throw new Error("Unknown operation");
      }

      if (response.data.success) {
        toast.success(
          `${
            activeOperation.charAt(0).toUpperCase() + activeOperation.slice(1)
          } operation completed successfully`
        );
        resetForm();
      } else {
        toast.error(response.data.message);
      }
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Operation failed");
    } finally {
      setLoading(false);
    }
  };

  const operations = [
    { id: "insert", label: "Insert Record" },
    { id: "update", label: "Update Record" },
    { id: "delete", label: "Delete Record" },
  ];

  const renderFormField = (column: any) => {
    const value = formData[column.columnName] || "";

    return (
      <div key={column.columnName} className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {column.columnName}
          {!column.nullable && <span className="text-red-500 ml-1">*</span>}
          {currentTableMetadata?.primaryKeys?.includes(column.columnName) && (
            <span className="ml-2 text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
              PK
            </span>
          )}
        </label>
        <input
          type={getInputType(column.dataType)}
          value={value}
          onChange={(e) => handleInputChange(column.columnName, e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder={`Enter ${column.columnName} (${column.dataType})`}
        />
        <p className="text-xs text-gray-500 mt-1">
          Type: {column.dataType} • {column.nullable ? "Nullable" : "Required"}
        </p>
      </div>
    );
  };

  const getInputType = (dataType: string) => {
    const type = dataType.toLowerCase();
    if (type.includes("int") || type.includes("serial")) return "number";
    if (type.includes("bool")) return "checkbox";
    if (type.includes("date") || type.includes("timestamp"))
      return "datetime-local";
    return "text";
  };

  return (
    <div className="h-full flex flex-col font-fix">
      <div className="flex-shrink-0 p-6 pb-4">
        <h2 className="text-2xl font-bold mb-2 text-gray-900">
          DML Operations
        </h2>
        <p className="text-gray-600 font-medium">
          Insert, update, and delete records
        </p>
      </div>

      {/* Table Selection */}
      <div className="flex-shrink-0 px-6 pb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Table
        </label>
        <select
          value={currentTable}
          onChange={(e) => setCurrentTable(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="">Choose a table...</option>
          {tables.map((table) => (
            <option key={table.tableName} value={table.tableName}>
              {table.tableName}
            </option>
          ))}
        </select>
      </div>

      {currentTable && (
        <>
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

          <div className="flex-1 overflow-auto px-6">
            {/* Record ID for Update/Delete */}
            {(activeOperation === "update" || activeOperation === "delete") && (
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Record ID
                </label>
                <input
                  type="text"
                  value={recordId}
                  onChange={(e) => setRecordId(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter the ID of the record to modify"
                />
              </div>
            )}

            {/* Form Fields */}
            {activeOperation !== "delete" && currentTableMetadata && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold mb-4">
                  {activeOperation === "insert"
                    ? "New Record Data"
                    : "Updated Fields"}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {currentTableMetadata.columns.map(renderFormField)}
                </div>
              </div>
            )}

            {/* Delete Confirmation */}
            {activeOperation === "delete" && (
              <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg
                      className="h-5 w-5 text-red-400"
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
                    <h3 className="text-sm font-medium text-red-800">
                      Warning: Delete Operation
                    </h3>
                    <div className="mt-2 text-sm text-red-700">
                      <p>
                        This will permanently delete the record with ID "
                        {recordId}" from table "{currentTable}". This action
                        cannot be undone.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="flex gap-2">
              <button
                onClick={executeOperation}
                disabled={loading}
                className={`px-6 py-2 text-white rounded-lg disabled:opacity-50 ${
                  activeOperation === "delete"
                    ? "bg-red-600 hover:bg-red-700"
                    : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                {loading
                  ? "Processing..."
                  : `${
                      activeOperation.charAt(0).toUpperCase() +
                      activeOperation.slice(1)
                    } Record`}
              </button>
              <button
                onClick={resetForm}
                className="px-6 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
              >
                Reset
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
