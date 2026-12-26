import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import App from "../App";
import { Header } from "./Header";

describe("Header", () => {
  it("announces the menu state, closes on Escape and returns focus to the toggle", () => {
    render(<Header />);
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));
    const close = screen.getByRole("button", { name: "Close Menu" });
    expect(close).toHaveAttribute("aria-expanded", "true");
    fireEvent.keyDown(document, { key: "Escape" });
    const toggle = screen.getByRole("button", { name: "Menu" });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    expect(toggle).toHaveFocus();
  });

  it("closes the menu when the primary action is taken", () => {
    render(<Header />);
    fireEvent.click(screen.getByRole("button", { name: "Menu" }));
    fireEvent.click(screen.getByRole("link", { name: "Contact Me" }));
    expect(screen.getByRole("button", { name: "Menu" })).toHaveAttribute("aria-expanded", "false");
  });

  it("points every in-page nav link at an element that exists", () => {
    render(<App />);
    for (const link of screen.getAllByRole("link")) {
      const href = link.getAttribute("href");
      if (href?.startsWith("#")) expect(document.querySelector(href), href).not.toBeNull();
    }
  });

  it("names nav links after the case study sections and marks the active one", () => {
    let callback: IntersectionObserverCallback | undefined;
    class FakeObserver {
      constructor(cb: IntersectionObserverCallback) {
        callback = cb;
      }
      observe() {}
      disconnect() {}
      unobserve() {}
      takeRecords() {
        return [];
      }
      root = null;
      rootMargin = "";
      thresholds = [];
    }
    vi.stubGlobal("IntersectionObserver", FakeObserver);
    try {
      render(<App />);
      const nav = screen.getByRole("navigation", { name: "Main" });
      expect(within(nav).getByRole("link", { name: "NowPill" })).toHaveAttribute(
        "href",
        "#work-nowpill",
      );
      expect(within(nav).getByRole("link", { name: "Mailin" })).toHaveAttribute(
        "href",
        "#work-mailin",
      );
      expect(within(nav).getByRole("link", { name: "Yellow Djibouti" })).toHaveAttribute(
        "href",
        "#work-yellow-djibouti",
      );
      act(() => {
        callback?.(
          [
            {
              target: document.getElementById("work-yellow-djibouti"),
              boundingClientRect: { top: 100 },
            } as unknown as IntersectionObserverEntry,
          ],
          {} as IntersectionObserver,
        );
      });
      expect(within(nav).getByRole("link", { name: "Yellow Djibouti" })).toHaveAttribute(
        "aria-current",
        "location",
      );
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
