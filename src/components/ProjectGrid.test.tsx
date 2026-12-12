import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import type { Project } from "../data/projects";
import { ProjectGrid } from "./ProjectGrid";

const projects: Project[] = [
  {
    id: "tasks",
    title: "Tasks",
    description: "Flutter to-do app with reminders.",
    category: "flutter",
    tags: ["Flutter", "Dart"],
    language: "Dart",
    stars: 0,
    forks: 0,
    updatedAt: "2026-09-24T00:00:00Z",
    url: "https://github.com/ibro-3/tasks",
    homepageUrl: null,
    featured: false,
  },
  {
    id: "crm",
    title: "CRM",
    description: "Django and React CRM.",
    category: "react-web",
    tags: ["Django", "React"],
    language: "JavaScript",
    stars: 3,
    forks: 0,
    updatedAt: "2026-04-29T00:00:00Z",
    url: "https://github.com/ibro-3/crm",
    homepageUrl: null,
    featured: true,
  },
];

beforeEach(() => {
  window.history.replaceState(null, "", "/");
});

describe("ProjectGrid", () => {
  it("renders a card per project without printing a 0 star count", () => {
    render(<ProjectGrid projects={projects} />);
    expect(screen.getByRole("heading", { name: "Tasks" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "CRM" })).toBeInTheDocument();
    expect(screen.queryByText(/0 stars/)).not.toBeInTheDocument();
    expect(screen.getByText(/3 stars/)).toBeInTheDocument();
  });

  it("filters by category button and reflects the choice in the URL", () => {
    render(<ProjectGrid projects={projects} />);
    fireEvent.click(screen.getByRole("button", { name: /Flutter/ }));
    expect(screen.getByRole("heading", { name: "Tasks" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "CRM" })).not.toBeInTheDocument();
    expect(window.location.search).toContain("category=flutter");
  });

  it("shows an empty state with a clear action when the URL query matches nothing", () => {
    window.history.replaceState(null, "", "/?q=no-such-project");
    render(<ProjectGrid projects={projects} />);
    expect(screen.getByText(/No Projects Match/i)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Clear Filters" }));
    expect(screen.getByRole("heading", { name: "Tasks" })).toBeInTheDocument();
    expect(window.location.search).toBe("");
  });

  it("gives each repository link a unique accessible name that announces the new tab", () => {
    render(<ProjectGrid projects={projects} />);
    expect(screen.getByRole("link", { name: /View Repository for CRM \(opens in a new tab\)/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /View Repository for Tasks \(opens in a new tab\)/i })).toBeInTheDocument();
  });

  it("has no axe violations", async () => {
    const { container } = render(<ProjectGrid projects={projects} />);
    const { default: axe } = await import("axe-core");
    const results = await axe.run(container);
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });

  it("announces the result count in a polite live region", () => {
    render(<ProjectGrid projects={projects} />);
    expect(screen.getByRole("status")).toHaveTextContent("2 projects");
  });
});
