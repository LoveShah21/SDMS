"use client";

import { useEffect, useState } from "react";
import {
  TableCellsIcon,
  CommandLineIcon,
  WrenchScrewdriverIcon,
  PencilSquareIcon,
} from "@heroicons/react/24/outline";
import { apiService } from "@/services/api";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: "tables" | "sql" | "ddl" | "dml") => void;
  selectedTable: string;
  setSelectedTable: (table: string) => void;
}

interface TableMetadata {
  tableName: string;
  tableType: string;
  columns: any[];
}

export default function Sidebar({
  activeTab,
  setActiveTab,
  selectedTable,
  setSelectedTable,
}: SidebarProps) {
  const [tables, setTables] = useState<TableMetadata[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTables();
  }, []);

  const loadTables = async () => {
    try {
      const response = await apiService.getTables();
      setTables(response.data);
    } catch (error) {
      console.error("Error loading tables:", error);
    } finally {
      setLoading(false);
    }
  };

  const menuItems = [
    { id: "tables", label: "Tables", icon: TableCellsIcon },
    { id: "sql", label: "SQL Console", icon: CommandLineIcon },
    { id: "ddl", label: "DDL Operations", icon: WrenchScrewdriverIcon },
    { id: "dml", label: "DML Operations", icon: PencilSquareIcon },
  ];

  return (
    <div className="w-64 bg-white shadow-lg border-r border-gray-200 font-fix">
      <div className="p-4 border-b border-gray-200">
        <h1 className="text-xl font-bold text-gray-900">DB Admin</h1>
      </div>

      <nav className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => setActiveTab(item.id as any)}
                className={`w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  activeTab === item.id
                    ? "bg-primary-100 text-primary-700"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                <item.icon className="w-5 h-5 mr-3" />
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="p-4 border-t border-gray-200">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Tables</h3>
        {loading ? (
          <div className="text-sm text-gray-500">Loading...</div>
        ) : (
          <ul className="space-y-1 max-h-96 overflow-y-auto">
            {tables.map((table) => (
              <li key={table.tableName}>
                <button
                  onClick={() => {
                    setSelectedTable(table.tableName);
                    setActiveTab("tables");
                  }}
                  className={`w-full text-left px-2 py-1 text-sm rounded transition-colors ${
                    selectedTable === table.tableName
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {table.tableName}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
