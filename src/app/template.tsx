import type { ReactNode } from "react";

/**
 * Route-level entrance transition. Pure CSS opacity fade (no transform, so
 * fixed navigation and dialogs keep their viewport positioning) and fully
 * disabled under `prefers-reduced-motion`.
 */
export default function Template({ children }: { children: ReactNode }) {
  return <div className="page-enter">{children}</div>;
}
