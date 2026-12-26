import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { PROJECTS } from "../data/projects";
import { ProjectGrid } from "./ProjectGrid";

describe("ProjectGrid (compact recent work)", () => {
  it("lists the active repositories outside the case studies in recency order", () => {
    render(<ProjectGrid projects={PROJECTS} />);
    const headings = screen.getAllByRole("heading", { level: 3 }).map((h) => h.textContent);
    expect(headings).toEqual(["Amux", "Expressive Profile", "Snarf"]);
    expect(screen.getByRole("heading", { name: "Recent Work" })).toBeInTheDocument();
  });

  it("renders no empty stack panels", () => {
    render(<ProjectGrid projects={PROJECTS} />);
    expect(screen.queryByRole("img", { name: /Stack:/i })).not.toBeInTheDocument();
  });

  it("links to the full GitHub archive", () => {
    render(<ProjectGrid projects={PROJECTS} />);
    expect(screen.getByRole("link", { name: /all .* repositories on GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/ibro-3",
    );
  });

  it("gives each repository link a unique accessible name that announces the new tab", () => {
    render(<ProjectGrid projects={PROJECTS} />);
    expect(
      screen.getByRole("link", { name: /View Repository for Amux \(opens in a new tab\)/i }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: /Live Demo for Expressive Profile \(opens in a new tab\)/i }),
    ).toBeInTheDocument();
  });

  it("has no axe violations", async () => {
    const { container } = render(<ProjectGrid projects={PROJECTS} />);
    const { default: axe } = await import("axe-core");
    const results = await axe.run(container);
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
});
