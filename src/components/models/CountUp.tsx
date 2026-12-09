"use client";

import { useEffect, useRef, useState } from "react";
import { formatTwd } from "@/lib/site-data";

/** 金額數字滾動進場（尊重 prefers-reduced-motion） */
export function CountUp({ value, prefix = "NT$ " }: { value: number; prefix?: string }) {
  const [display, setDisplay] = useState(value);
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const duration = 700;
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setDisplay(Math.round(value * eased));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [value]);
  return (
    <>
      {prefix}
      {formatTwd(display)}
    </>
  );
}
