"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = mounted ? resolvedTheme === "dark" : false;

  const handleToggle = () => {
    const nextTheme = isDark ? "light" : "dark";
    setTheme(nextTheme);
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label={
        mounted
          ? isDark
            ? "Switch to light mode"
            : "Switch to dark mode"
          : "Toggle light and dark theme"
      }
      title={mounted ? (isDark ? "Switch to light mode" : "Switch to dark mode") : "Toggle theme"}
      className="relative inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-zinc-200/90 bg-white text-zinc-700 transition-colors duration-200 hover:border-zinc-300 hover:bg-zinc-50 hover:text-zinc-950 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-zinc-700 dark:hover:bg-zinc-900 dark:hover:text-zinc-50"
    >
      <Sun
        className="h-[18px] w-[18px] scale-0 rotate-90 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] dark:scale-100 dark:rotate-0"
        strokeWidth={1.75}
      />
      <Moon
        className="absolute h-[18px] w-[18px] scale-100 rotate-0 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] dark:scale-0 dark:-rotate-90"
        strokeWidth={1.75}
      />
    </button>
  );
}
