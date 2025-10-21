"use client";
import React from "react";
import Logo from "../Logo";
import SidebarLink from "./SidebarLink";
import SidebarFooter from "./SidebarFooter";
import { navigation } from "@/lib/navigation";

export default function SidebarContent() {
  return (
    <div className="flex h-full flex-col">
      <div className="hidden md:flex h-16 items-center justify-between">
        <Logo />
      </div>

      <nav className="mt-4 flex-1 overflow-y-auto">
        {navigation.map((item) => (
          <SidebarLink key={item.name} {...item} />
        ))}
      </nav>

      <SidebarFooter />
    </div>
  );
}
