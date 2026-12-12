import { useCallback, useEffect, useState } from "react";

/**
 * One URL query param as state, without a router. The URL stays the
 * shareable source of truth (Web Interface Guidelines: URL reflects state);
 * history.replaceState avoids a new history entry per keystroke or filter
 * click, and popstate keeps back/forward in sync.
 */
export function useQueryParam(key: string, fallback: string): [string, (value: string) => void] {
  const read = useCallback(
    () => new URLSearchParams(window.location.search).get(key) ?? fallback,
    [key, fallback],
  );
  const [value, setValueState] = useState<string>(() => read());

  useEffect(() => {
    const onPop = () => setValueState(read());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [read]);

  const setValue = useCallback(
    (next: string) => {
      const params = new URLSearchParams(window.location.search);
      if (next === fallback || next === "") params.delete(key);
      else params.set(key, next);
      const qs = params.toString();
      window.history.replaceState(
        null,
        "",
        `${window.location.pathname}${qs ? `?${qs}` : ""}${window.location.hash}`,
      );
      setValueState(next);
    },
    [key, fallback],
  );

  return [value, setValue];
}
