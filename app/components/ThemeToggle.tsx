"use client";

import { useTheme, toggleTheme } from "../hooks/useTheme";

export default function ThemeToggle() {
  const theme = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      title={isDark ? "Light mode" : "Dark mode"}
    >
      {/* Sun — visible in dark mode (switch to light) */}
      <span className="theme-toggle__icon theme-toggle__icon--sun" aria-hidden>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
          <circle cx="12" cy="12" r="4.25" fill="currentColor" />
          <path
            d="M12 2.25v1.8M12 19.95v1.8M4.05 4.05l1.27 1.27M18.68 18.68l1.27 1.27M2.25 12h1.8M19.95 12h1.8M4.05 19.95l1.27-1.27M18.68 5.32l1.27-1.27"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        </svg>
      </span>

      {/* Moon — visible in light mode (switch to dark) */}
      <span className="theme-toggle__icon theme-toggle__icon--moon" aria-hidden>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          <path
            d="M20.2 14.05A8.35 8.35 0 0 1 9.95 3.8a8.4 8.4 0 1 0 10.25 10.25Z"
            fill="currentColor"
          />
          <circle cx="17.2" cy="7.4" r="1.1" fill="currentColor" opacity="0.25" />
        </svg>
      </span>
    </button>
  );
}
