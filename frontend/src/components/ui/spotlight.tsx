import React, { useCallback } from "react";
import { cn } from "@/lib/utils";

/** A container whose border and background glow follow the cursor (see .spotlight in index.css). */
export const Spotlight = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement> & { as?: React.ElementType }>(
  ({ className, onMouseMove, as: Tag = "div", ...props }, ref) => {
    const handleMove = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
        e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
        onMouseMove?.(e);
      },
      [onMouseMove],
    );
    return <Tag ref={ref} onMouseMove={handleMove} className={cn("spotlight", className)} {...props} />;
  },
);
Spotlight.displayName = "Spotlight";
