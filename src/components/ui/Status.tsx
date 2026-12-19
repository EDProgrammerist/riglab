import type { ReactNode } from "react";
export function Status({ children }: { children: ReactNode }) {
  return <p role="status">{children}</p>;
}
