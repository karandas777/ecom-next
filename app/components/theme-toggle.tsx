"use client";

import { useEffect, useSyncExternalStore } from "react";
import { FaMoon, FaSun } from "react-icons/fa6";

const storageKey = "mavora-theme";
const changeEvent = "mavora-theme-change";

function getThemeSnapshot() {
  if (typeof window === "undefined") {
    return false;
  }

  const storedTheme = window.localStorage.getItem(storageKey);

  if (storedTheme) {
    return storedTheme === "dark";
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function subscribeToTheme(onStoreChange: () => void) {
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  window.addEventListener("storage", onStoreChange);
  window.addEventListener(changeEvent, onStoreChange);
  media.addEventListener("change", onStoreChange);

  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(changeEvent, onStoreChange);
    media.removeEventListener("change", onStoreChange);
  };
}

export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, () => false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  function toggleTheme() {
    const nextIsDark = !isDark;

    document.documentElement.classList.toggle("dark", nextIsDark);
    window.localStorage.setItem(storageKey, nextIsDark ? "dark" : "light");
    window.dispatchEvent(new Event(changeEvent));
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="btn-lift whitespace-nowrap rounded-full border border-stone-300 bg-white px-3 py-2 text-center text-sm font-bold text-stone-950 shadow-sm hover:border-stone-950 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-50 dark:hover:border-stone-400"
      aria-pressed={isDark}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <span className="inline-flex items-center justify-center gap-2">
        {isDark ? <FaSun aria-hidden="true" /> : <FaMoon aria-hidden="true" />}
        {isDark ? "Light" : "Dark"}
      </span>
    </button>
  );
}
