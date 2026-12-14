"use client";

import { useEffect } from "react";

/** Applies the theme saved by the homepage toggle on pages without the Navbar. */
export default function ThemeSync() {
  useEffect(() => {
    if (localStorage.getItem("theme") === "dark") {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  }, []);
  return null;
}
