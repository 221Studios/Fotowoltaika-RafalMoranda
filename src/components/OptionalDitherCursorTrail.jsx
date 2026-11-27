"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const DitherCursorTrail = dynamic(() => import("./DitherCursorTrail"), {
  ssr: false,
});

export default function OptionalDitherCursorTrail() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isTouch =
      (typeof window.matchMedia === "function" &&
        window.matchMedia("(hover: none)").matches) ||
      "ontouchstart" in window;
    const prefersReducedMotion =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    setEnabled(!isTouch && !prefersReducedMotion);
  }, []);

  return enabled ? <DitherCursorTrail /> : null;
}
