import { BarcodeIcon, HouseIcon } from "@phosphor-icons/react";
import type { ElementType } from "react";

export type NavItem = { name: string; href: string; icon: ElementType };

export const navigation: NavItem[] = [
  { name: "Dashboard", href: "/", icon: HouseIcon },
  { name: "Products", href: "/products", icon: BarcodeIcon },
];
