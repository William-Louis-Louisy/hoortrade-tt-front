"use client";
import { useState } from "react";
import SidebarContent from "./SidebarContent";
import { XIcon, ListIcon } from "@phosphor-icons/react";

export default function MobileSidebar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="md:hidden p-2"
        aria-label="Open menu"
      >
        <ListIcon size={24} />
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed inset-y-0 left-0 z-50 flex flex-col w-64 transform bg-element transition-transform duration-300 ease-in-out md:hidden
        ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex justify-between items-center p-4 border-b border-neutral-200">
          <span className="text-lg font-semibold">Menu</span>
          <button onClick={() => setOpen(false)} aria-label="Close menu">
            <XIcon size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-4">
          <SidebarContent />
        </div>
      </div>
    </>
  );
}
