import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { CASE_STUDIES } from "../data/caseStudies";
import { PROJECTS, type Project } from "../data/projects";
import { FeaturedWork } from "./FeaturedWork";

describe("FeaturedWork", () => {
  it("renders deep and compact case studies with their problem, result and status", () => {
    render(<FeaturedWork projects={PROJECTS} />);

    for (const [id, heading] of [
      ["nowpill", "NowPill"],
      ["mailin", "Mailin"],
      ["ydj2", "Yellow Djibouti"],
      ["ytdlp", "YtDlp"],
      ["wishare", "Wishare"],
    ] as const) {
      const study = CASE_STUDIES[id];
      expect(screen.getByRole("heading", { name: heading }), heading).toBeInTheDocument();
      expect(screen.getByText(study.problem), id).toBeInTheDocument();
      expect(screen.getByText(study.result), id).toBeInTheDocument();
      if (study.status) expect(screen.getByText(study.status), id).toBeInTheDocument();
    }

    expect(screen.getByRole("heading", { name: "NowPill" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Mailin" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Yellow Djibouti" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "YtDlp" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Wishare" })).toBeInTheDocument();
  });

  it("links Yellow Djibouti to its live demo and repository", () => {
    render(<FeaturedWork projects={PROJECTS} />);
    expect(screen.getByRole("link", { name: /Open the Yellow Djibouti demo/i })).toHaveAttribute(
      "href",
      "https://ydj2.vercel.app",
    );
    expect(screen.getByRole("link", { name: /Yellow Djibouti Repository/i })).toHaveAttribute(
      "href",
      "https://github.com/ibro-3/ydj2",
    );
  });

  it("replaces feature-bulb blurbs with case-study decisions", () => {
    render(<FeaturedWork projects={PROJECTS} />);
    expect(screen.queryByText("GitHub Profile Blocks")).not.toBeInTheDocument();
    expect(screen.queryByText("135 Yellow Djibouti Business Pages")).not.toBeInTheDocument();
  });

  it("renders a labelled technical visual when a project has no screenshot", () => {
    render(<FeaturedWork projects={PROJECTS} />);
    expect(screen.getByRole("img", { name: /Rust.*GTK 4.*WinUI 3/i })).toBeInTheDocument();
  });

  it("renders standalone projects such as NeoLink when supplied", async () => {
    const fixture: Project = {
      id: "neolink",
      title: "NeoLink",
      description: "Private project supplied by the owner.",
      category: "react-web",
      tags: ["React"],
      language: "TypeScript",
      stars: 0,
      forks: 0,
      updatedAt: "2026-12-26T00:00:00Z",
      url: "https://github.com/ibro-3/neolink",
      homepageUrl: null,
      featured: false,
    };
    vi.resetModules();
    vi.doMock("../data/standalone.json", () => ({ default: [fixture] }));
    try {
      const { FeaturedWork: Fresh } = await import("./FeaturedWork");
      render(<Fresh projects={[]} />);
      expect(screen.getByRole("heading", { name: "NeoLink" })).toBeInTheDocument();
      expect(screen.getByRole("link", { name: /NeoLink Repository/i })).toBeInTheDocument();
    } finally {
      vi.doUnmock("../data/standalone.json");
      vi.resetModules();
    }
  });

  it("renders no repository anchor for a private standalone project with url null", async () => {
    const fixture: Project = {
      id: "neolink",
      title: "NeoLink",
      description: "Private project supplied by the owner.",
      category: "react-web",
      tags: ["React"],
      language: "TypeScript",
      stars: 0,
      forks: 0,
      updatedAt: "2026-12-26T00:00:00Z",
      url: null,
      homepageUrl: null,
      featured: false,
    };
    vi.resetModules();
    vi.doMock("../data/standalone.json", () => ({ default: [fixture] }));
    try {
      const { FeaturedWork: Fresh } = await import("./FeaturedWork");
      const { container } = render(<Fresh projects={[]} />);
      expect(screen.getByRole("heading", { name: "NeoLink" })).toBeInTheDocument();
      expect(screen.queryByRole("link", { name: /NeoLink Repository/i })).not.toBeInTheDocument();
      const anchors = [...container.querySelectorAll("#work-neolink a")];
      expect(anchors.every((a) => a.hasAttribute("href"))).toBe(true);
    } finally {
      vi.doUnmock("../data/standalone.json");
      vi.resetModules();
    }
  });
});
