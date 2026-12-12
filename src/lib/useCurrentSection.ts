import { useEffect, useState } from "react";

/**
 * Returns the id of the last section whose top has passed the probe line,
 * which is the section containing that line when sections are ordered.
 */
export function pickCurrentSection(entries: { id: string; top: number }[], y: number): string | null {
  let current: string | null = null;
  for (const entry of [...entries].sort((a, b) => a.top - b.top)) {
    if (entry.top <= y + 1) current = entry.id;
  }
  return current;
}

/** Tracks which of the given section ids currently crosses the viewport middle. */
export function useCurrentSection(ids: string[]): string | null {
  const [current, setCurrent] = useState<string | null>(null);
  const key = ids.join("|");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const targets = key.split("|").filter(Boolean);
    const tops = new Map<string, number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          tops.set(entry.target.id, entry.boundingClientRect.top + window.scrollY);
        }
        const known = targets.flatMap((id) => {
          const top = tops.get(id);
          return top === undefined ? [] : [{ id, top }];
        });
        setCurrent(pickCurrentSection(known, window.scrollY + window.innerHeight / 2));
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const id of targets) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [key]);

  return current;
}
