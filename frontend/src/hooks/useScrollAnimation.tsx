import React, { useEffect, useRef, useState } from "react";

/** True once the element has scrolled into view (fires once). */
export function useInView<T extends Element = HTMLDivElement>(options: IntersectionObserverInit = {}) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  const { threshold = 0.15, rootMargin = "0px 0px -8% 0px" } = options;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") return setInView(true);
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin]);

  return { ref, inView };
}

type Direction = "up" | "left" | "right" | "scale" | "none";
const hidden: Record<Direction, string> = {
  up: "translate-y-6",
  left: "-translate-x-6",
  right: "translate-x-6",
  scale: "scale-[0.97]",
  none: "",
};

/** Fades/slides children in when they enter the viewport. */
export const Reveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
  as?: keyof JSX.IntrinsicElements;
}> = ({ children, className = "", delay = 0, direction = "up", as = "div" }) => {
  const { ref, inView } = useInView<HTMLElement>();
  const Tag = as as React.ElementType;
  return (
    <Tag
      ref={ref}
      data-reveal=""
      className={`transition-[opacity,transform,filter] duration-1000 ease-out-expo motion-reduce:transition-none ${
        inView ? "opacity-100 translate-x-0 translate-y-0 scale-100 blur-0" : `opacity-0 blur-[3px] ${hidden[direction]}`
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
};

/** Backwards-compatible alias. */
export const ScrollReveal = Reveal;
