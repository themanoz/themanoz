"use client";

import { themeStorageKey } from "./theme-preference";

function toggleTheme() {
  const root = document.documentElement;
  const enableDark = root.dataset.theme !== "dark";

  if (enableDark) root.dataset.theme = "dark";
  else delete root.dataset.theme;

  try {
    localStorage.setItem(themeStorageKey, enableDark ? "dark" : "light");
  } catch {
    // The current page still switches when browser storage is unavailable.
  }
}

export function ThemeToggle() {
  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme}>
      <span className="theme-toggle-dark">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M20.9 13.35A9 9 0 0 1 10.65 3.1 9 9 0 1 0 20.9 13.35Z" />
        </svg>
        <span className="sr-only">Switch to dark theme</span>
      </span>
      <span className="theme-toggle-light">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4m0-14.2-1.4 1.4M6.3 17.7l-1.4 1.4" />
        </svg>
        <span className="sr-only">Switch to light theme</span>
      </span>
    </button>
  );
}
