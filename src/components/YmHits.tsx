"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export default function YmHits({ id }: { id: number }) {
  const path = usePathname();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    try {
      (window as unknown as { ym?: (...a: unknown[]) => void }).ym?.(id, "hit", location.href);
    } catch {}
  }, [path, id]);
  return null;
}
