"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import TableViewer from "@/components/TableViewer";
import SQLConsole from "@/components/SQLConsole";
import DDLOperations from "@/components/DDLOperations";
import DMLOperations from "@/components/DMLOperations";

type ActiveTab = "tables" | "sql" | "ddl" | "dml";

export default function Home() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("tables");
  const [selectedTable, setSelectedTable] = useState<string>("");

  const renderContent = () => {
    switch (activeTab) {
      case "tables":
        return <TableViewer selectedTable={selectedTable} />;
      case "sql":
        return <SQLConsole />;
      case "ddl":
        return <DDLOperations />;
      case "dml":
        return <DMLOperations selectedTable={selectedTable} />;
      default:
        return <TableViewer selectedTable={selectedTable} />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 font-fix">
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedTable={selectedTable}
        setSelectedTable={setSelectedTable}
      />
      <main className="flex-1 overflow-hidden">
        <div className="h-full p-6">
          <div className="bg-white rounded-lg shadow-sm h-full overflow-hidden">
            {renderContent()}
          </div>
        </div>
      </main>
    </div>
  );
}
