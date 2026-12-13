"use client";

import { useLayoutEffect } from "react";
import { ContrastIcon } from "./icons";
import { THEME_STORAGE_KEY, type Theme } from "./theme";

const darkQuery = "(prefers-color-scheme: dark)";

function systemTheme(): Theme {
  return matchMedia(darkQuery).matches ? "dark" : "light";
}

function savedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
}

export function toggleTheme() {
  const next: Theme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try {
    // Picking the OS theme again goes back to following the OS.
    if (next === systemTheme()) localStorage.removeItem(THEME_STORAGE_KEY);
    else localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {}
}

export function ThemeToggle() {
  useLayoutEffect(() => {
    // Re-apply after React's dev-mode remount clears <html> attributes
    // (no-op in production), and keep following the OS until the user picks.
    applyTheme(savedTheme() ?? systemTheme());

    const media = matchMedia(darkQuery);
    const onSystemChange = () => {
      if (!savedTheme()) applyTheme(systemTheme());
    };
    media.addEventListener("change", onSystemChange);
    return () => media.removeEventListener("change", onSystemChange);
  }, []);

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className="grid size-8 place-items-center rounded-full text-foreground transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <ContrastIcon className="size-4" />
    </button>
  );
}
