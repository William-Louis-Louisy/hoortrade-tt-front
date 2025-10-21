import React, { Dispatch, SetStateAction } from "react";
import { cn } from "@/lib/utils";
import { GridNineIcon, ListBulletsIcon } from "@phosphor-icons/react";

export type DisplayMode = "list" | "grid";

interface Tab {
  name: string;
  icon: React.ElementType;
  mode: DisplayMode;
}

const tabs: Tab[] = [
  { name: "Products list", icon: ListBulletsIcon, mode: "list" },
  { name: "Products grid", icon: GridNineIcon, mode: "grid" },
];

export default function ProductsDisplayTabs({
  selectedMode,
  setMode,
}: {
  selectedMode: DisplayMode;
  setMode: Dispatch<SetStateAction<DisplayMode>>;
}) {
  return (
    <div>
      <div
        aria-label="Tabs"
        className="isolate flex divide-x divide-gray-200 rounded-lg shadow"
      >
        {tabs.map((tab, tabIdx) => (
          <button
            key={tab.name}
            title={tab.name}
            onClick={() => setMode(tab.mode)}
            className={cn(
              tab.mode === selectedMode
                ? "text-gray-900"
                : "text-gray-500 hover:text-gray-700",
              tabIdx === 0 ? "rounded-l-lg" : "",
              tabIdx === tabs.length - 1 ? "rounded-r-lg" : "",
              "group relative min-w-0 flex-1 overflow-hidden bg-element px-4 py-2 text-center text-sm font-medium hover:bg-gray-50 focus:z-10"
            )}
          >
            <span>{<tab.icon size={20} />}</span>
            <span
              aria-hidden="true"
              className={cn(
                tab.mode === selectedMode ? "bg-accent" : "bg-transparent",
                "absolute inset-x-0 bottom-0 h-0.5"
              )}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
