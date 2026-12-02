"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

// true in the browser, false during server rendering.
// The server cannot know the visitor's theme, so we render the button only in the browser.
function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const isClient = useIsClient();

  if (!isClient) {
    // Same size as the button, so the layout does not jump.
    return <div className="h-9 w-24" aria-hidden />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="border-border hover:bg-foreground/5 h-9 w-24 rounded-md border text-sm"
    >
      {isDark ? "حالت روشن" : "حالت تیره"}
    </button>
  );
}
