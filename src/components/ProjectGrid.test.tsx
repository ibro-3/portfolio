import { fireEvent, render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it } from "vitest";
import type { Project } from "../data/projects";
import {
  MAX_VISIBLE_PROJECTS,
  PHONE_MAX_VISIBLE_PROJECTS,
  ProjectGrid,
  TABLET_MAX_VISIBLE_PROJECTS,
  visibleLimit,
} from "./ProjectGrid";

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

const many: Project[] = Array.from({ length: 20 }, (_, i) => ({
  ...projects[0],
  id: `repo-${i}`,
  title: `Repo ${i}`,
  updatedAt: `2026-01-${String((i % 28) + 1).padStart(2, "0")}T00:00:00Z`,
}));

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

  it("keeps a shorter index on tablets and phones so the section stays two screens", () => {
    expect(visibleLimit(false)).toBe(MAX_VISIBLE_PROJECTS);
    expect(visibleLimit(false, true)).toBe(TABLET_MAX_VISIBLE_PROJECTS);
    expect(visibleLimit(true, true)).toBe(PHONE_MAX_VISIBLE_PROJECTS);
    expect(visibleLimit(true)).toBe(PHONE_MAX_VISIBLE_PROJECTS);
  });

  it("caps the rendered index and points the rest at GitHub", () => {
    render(<ProjectGrid projects={many} />);
    expect(screen.getAllByRole("heading", { level: 3 })).toHaveLength(MAX_VISIBLE_PROJECTS);
    expect(screen.getByRole("link", { name: /all 20 repositories on GitHub/i })).toHaveAttribute(
      "href",
      "https://github.com/ibro-3",
    );
  });

  it("still shows a project that only a filter can reach", () => {
    render(<ProjectGrid projects={many} />);
    // Repo 2 sorts below the visible cap, so only the filter can reach it.
    expect(screen.queryByRole("heading", { name: "Repo 2" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /Flutter/ }));
    fireEvent.change(screen.getByLabelText("Search Projects"), { target: { value: "Repo 2" } });
    expect(screen.getByRole("heading", { name: "Repo 2" })).toBeInTheDocument();
  });

  it("never shows the same screenshot twice in the section", () => {
    const shotProject: Project = {
      ...projects[0],
      id: "wishare",
      title: "Wishare",
      screenshot: { src: "./img/wishare-showcase.png", width: 400, height: 620, alt: "Wishare send screen" },
    };
    const { container } = render(<ProjectGrid projects={[shotProject]} />);
    const srcs = [...container.querySelectorAll("img")].map((img) => img.getAttribute("src"));
    expect(srcs.length).toBeGreaterThan(0);
    expect(new Set(srcs).size).toBe(srcs.length);
  });
});
