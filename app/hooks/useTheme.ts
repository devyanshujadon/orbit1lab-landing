"use client";

import { useSyncExternalStore } from "react";

export type Theme = "light" | "dark";

function getThemeSnapshot(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function getServerSnapshot(): Theme {
  return "light";
}

function subscribe(onStoreChange: () => void) {
  if (typeof document === "undefined") return () => {};

  const observer = new MutationObserver(onStoreChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getThemeSnapshot, getServerSnapshot);
}

export function useIsDark(theme: Theme) {
  return theme === "dark";
}

export function toggleTheme() {
  const html = document.documentElement;
  if (html.classList.contains("dark")) {
    html.classList.remove("dark");
    html.classList.add("light");
    html.style.colorScheme = "light";
    try {
      localStorage.setItem("orbit1lab-theme", "light");
    } catch {
      /* ignore */
    }
  } else {
    html.classList.remove("light");
    html.classList.add("dark");
    html.style.colorScheme = "dark";
    try {
      localStorage.setItem("orbit1lab-theme", "dark");
    } catch {
      /* ignore */
    }
  }
}
