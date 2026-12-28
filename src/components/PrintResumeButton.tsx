"use client";

import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-full bg-paper px-5 py-2.5 text-xs font-medium text-ink transition-colors hover:bg-accent print:hidden"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      Print / Save PDF
    </button>
  );
}
