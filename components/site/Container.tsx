import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Page-level wrapper: the single centred column used by every page. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className="mt-20 px-4">
      <div className={cn("mx-auto max-w-prose", className)}>{children}</div>
    </div>
  );
}
