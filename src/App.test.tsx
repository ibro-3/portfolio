import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("renders the skip link, single h1 and flagship sections", () => {
    render(<App />);
    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute("href", "#main");
    expect(screen.getByRole("heading", { level: 1, name: "Ibrahim: software engineer for hire" })).toBeInTheDocument();
    const heroLead = screen.getByText(/public repositories are on GitHub/i).closest("p")!.textContent ?? "";
    const statement = screen.getByText(/Small releases/i).textContent ?? "";
    expect(statement).not.toBe(heroLead);
    expect(heroLead).not.toMatch(/Small releases/i);
    expect(screen.getByRole("heading", { name: "Expressive Profile" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "NowPill" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Yellow Djibouti" })).toBeInTheDocument();
    expect(screen.getByRole("region", { name: "Approach" })).toBeInTheDocument();
  });

  it("lists real projects from the synced GitHub data", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "CRM" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /View Repository/i }).length).toBeGreaterThan(0);
  });
});
