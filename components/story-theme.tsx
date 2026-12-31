"use client";

import { Moon, Sun } from "lucide-react";

export function StoryTheme() {
  const toggle = () => {
    const theme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#142421" : "#f6f0e7");
    try {
      localStorage.setItem("ujjwal-theme", theme);
    } catch {
      /* Apply the theme even without storage. */
    }
  };
  return (
    <button
      className="theme-control"
      onClick={toggle}
      aria-label="Switch between light and dark colors"
      title="Switch colors"
    >
      <Sun className="sun-icon" size={19} />
      <Moon className="moon-icon" size={19} />
    </button>
  );
}
