import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("renders the skip link, a concrete engineering h1 and the curated case studies", () => {
    render(<App />);
    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute("href", "#main");
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Ibrahim: Flutter, Rust and React engineer",
      }),
    ).toBeInTheDocument();
    expect(screen.queryByText(/public repositories are on GitHub/i)).not.toBeInTheDocument();
    for (const heading of ["NowPill", "Mailin", "Yellow Djibouti", "YtDlp", "Wishare"]) {
      expect(screen.getByRole("heading", { name: heading })).toBeInTheDocument();
    }
    expect(screen.getByRole("region", { name: "Approach" })).toBeInTheDocument();
  });

  it("lists recent active repositories and links to the full GitHub archive", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "Recent Work" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Amux" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /View Repository/i }).length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: /all .* repositories on GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/ibro-3",
    );
  });

  it("has no axe violations across the full page", async () => {
    const { container } = render(<App />);
    const { default: axe } = await import("axe-core");
    const results = await axe.run(container);
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
});
