"use client";

import { usePathname } from "next/navigation";
import { followBars, repaintBars } from "@/lib/bars";
import { useIsomorphicLayoutEffect, usePageMotion, useSmoothScroll } from "@/lib/motion";

/**
 * Lives in the site layout. Smooth scrolling and the colours of the browser's
 * bars are set up once; the reveal layer is rebuilt on every pathname, so
 * nested routes (one article to the next) get fresh triggers even when no
 * layout or template remounts.
 */
export default function MotionRoot() {
  const pathname = usePathname();
  useIsomorphicLayoutEffect(() => window.nxBoot?.(), []);
  useIsomorphicLayoutEffect(() => followBars(), []);
  useIsomorphicLayoutEffect(() => repaintBars(), [pathname]);
  useSmoothScroll();
  usePageMotion(pathname);
  return null;
}
