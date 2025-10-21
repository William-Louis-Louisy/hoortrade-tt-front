import React from "react";
import SidebarContent from "./SidebarContent";

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:w-64 md:flex-col md:border-r md:border-gray-200 md:bg-element md:px-6 md:py-4 h-screen min-h-0">
      <SidebarContent />
    </aside>
  );
}
