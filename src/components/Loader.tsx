import React from "react";
import { SpinnerGapIcon } from "@phosphor-icons/react";

export default function Loader() {
  return (
    <div className="flex-1 size-full flex items-center justify-center">
      <div className="flex flex-col items-center justify-center gap-2">
        <SpinnerGapIcon size={32} weight="bold" className="animate-spin" />
        <span className="text-sm font-semibold">Loading...</span>
      </div>
    </div>
  );
}
