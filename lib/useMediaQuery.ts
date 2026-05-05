import { useEffect, useState } from "react";

/**
 * Reactively returns whether `window.matchMedia(query)` matches.
 * Returns `false` during SSR so layout never assumes a viewport size.
 */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia(query);
    const onChange = (e: MediaQueryListEvent | MediaQueryList) => setMatches(e.matches);
    onChange(mq);
    mq.addEventListener("change", onChange as (e: MediaQueryListEvent) => void);
    return () => mq.removeEventListener("change", onChange as (e: MediaQueryListEvent) => void);
  }, [query]);

  return matches;
}

export const useIsMobile = () => useMediaQuery("(max-width: 767.98px)");
export const useIsCompact = () => useMediaQuery("(max-width: 639.98px)");
