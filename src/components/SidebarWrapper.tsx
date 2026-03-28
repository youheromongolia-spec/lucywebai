"use client";
import { useState } from "react";
import Sidebar from "@/components/Sidebar";

export default function SidebarWrapper() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <Sidebar open={sidebarOpen} onCloseAction={() => setSidebarOpen(false)} />
      {!sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(true)}
          className="fixed top-5 left-5 z-50 flex flex-col gap-1.5 p-2 bg-ocean/80 rounded border border-moss/30 hover:bg-moss transition"
          aria-label="Open sidebar"
        >
          <span className="block w-7 h-0.5 bg-sand" />
          <span className="block w-7 h-0.5 bg-sand" />
          <span className="block w-7 h-0.5 bg-sand" />
        </button>
      )}
    </>
  );
}
