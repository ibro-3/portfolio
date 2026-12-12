import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("renders the skip link, single h1 and flagship sections", () => {
    render(<App />);
    expect(screen.getByRole("link", { name: "Skip to content" })).toHaveAttribute("href", "#main");
    expect(screen.getByRole("heading", { level: 1, name: "Software engineer for hire" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "A GitHub Profile Generator in Material 3" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "An Offline Habit Tracker in Flutter" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Yellow Djibouti: Local Services Directory in Next.js" })).toBeInTheDocument();
  });

  it("lists real projects from the synced GitHub data", () => {
    render(<App />);
    expect(screen.getByRole("heading", { name: "CRM" })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: /View Repository/i }).length).toBeGreaterThan(0);
  });
});
