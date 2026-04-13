import { useState, useEffect } from "react";

type ViewMode = "list" | "grid";

export function useGridViewPreference(key: string): [ViewMode, (v: ViewMode) => void] {
  const storageKey = `view_preference_${key}`;

  const [view, setView] = useState<ViewMode>(() => {
    if (typeof window === "undefined") return "list";
    return (localStorage.getItem(storageKey) as ViewMode) ?? "list";
  });

  useEffect(() => {
    localStorage.setItem(storageKey, view);
  }, [view, storageKey]);

  return [view, setView];
}
