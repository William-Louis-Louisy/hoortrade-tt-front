"use client";
import Link from "next/link";
import { cn } from "@/lib/utils";
import React, { ElementType } from "react";
import { usePathname } from "next/navigation";

interface SidebarLinkProps {
  name: string;
  href: string;
  icon: ElementType;
}

export default function SidebarLink({
  name,
  href,
  icon: Icon,
}: SidebarLinkProps) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      className={cn(
        "group flex items-center gap-x-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
        active
          ? "bg-accent/10 text-accent"
          : "text-neutral hover:bg-background/80 hover:text-accent"
      )}
    >
      <Icon
        className={cn(
          "h-5 w-5 shrink-0 transition-colors",
          active ? "text-accent" : "text-neutral group-hover:text-accent"
        )}
      />
      {name}
    </Link>
  );
}
