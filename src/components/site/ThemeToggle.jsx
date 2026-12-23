"use client";

import { Moon, Sun } from "lucide-react";
import { repaintBars } from "@/lib/bars";
import { cx } from "./ui";

export const THEME_KEY = "nexarrow-theme";

/**
 * A small two-sided switch: moon on the left, sun on the right, a disc over
 * the active one. It flips the `dark` class the head script set before paint,
 * and the disc is placed by CSS from that same class, so server and client
 * markup always agree.
 */
export default function ThemeToggle({ className = "" }) {
  const toggle = () => {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    root.classList.toggle("dark", next === "dark");
    root.style.colorScheme = next;
    repaintBars();
    try {
      window.localStorage.setItem(THEME_KEY, next);
    } catch {
      // Persistence is best-effort; private modes may refuse storage.
    }
  };

  return (
    <button type="button" onClick={toggle} aria-label="Switch between light and dark theme" className={cx("theme-switch shrink-0", className)}>
      <Moon size={14} strokeWidth={1.8} aria-hidden="true" />
      <Sun size={14} strokeWidth={1.8} aria-hidden="true" />
    </button>
  );
}
