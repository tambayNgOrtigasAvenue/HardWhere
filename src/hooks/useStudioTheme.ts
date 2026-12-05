"use client";

import { useCallback, useEffect, useState } from "react";

export type StudioTheme = "dark" | "light";

/** Manages Dark Studio / Light Studio theme state synced to `<html>` classList. */
export function useStudioTheme(initialTheme: StudioTheme = "dark") {
  const [theme, setTheme] = useState<StudioTheme>(initialTheme);

  useEffect(() => {
    const root = document.documentElement;
    const isLight = theme === "light";
    root.classList.toggle("theme-light", isLight);
    root.classList.toggle("dark", !isLight);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  return { theme, setTheme, toggleTheme };
}
