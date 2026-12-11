"use client";

import {
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import { observeNailoraEntrances } from "@/lib/public-site/nailora-entrance";

export function NailoraMotion({
  children,
  className,
  style,
  buttonFillTransition,
}: {
  children: ReactNode;
  className: string;
  style: CSSProperties;
  buttonFillTransition: "smooth" | "instant";
}) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (ref.current) return observeNailoraEntrances(ref.current);
  }, [children]);
  return (
    <div
      ref={ref}
      className={className}
      style={style}
      data-button-fill-transition={buttonFillTransition}
    >
      {children}
    </div>
  );
}
