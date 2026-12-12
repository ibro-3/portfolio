import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import type { Project } from "../data/projects";
import { FeaturedWork } from "./FeaturedWork";

const generatorNoShot: Project = {
  id: "material3-github-profile",
  title: "Expressive Profile",
  description: "Generator of GitHub profile READMEs.",
  category: "react-web",
  tags: ["React", "Material 3"],
  language: "JavaScript",
  stars: 0,
  forks: 0,
  updatedAt: "2026-10-31T00:00:00Z",
  url: "https://github.com/ibro-3/material3-github-profile",
  homepageUrl: "https://ibro-3.github.io/material3-github-profile/",
  featured: true,
};

describe("FeaturedWork", () => {
  it("always renders the #work and #mobile sections so nav anchors never go dead", () => {
    const { container } = render(<FeaturedWork projects={[]} />);
    expect(container.querySelector("#work")).not.toBeNull();
    expect(container.querySelector("#mobile")).not.toBeNull();
    expect(container.querySelector("#directory")).not.toBeNull();
    expect(screen.getByRole("heading", { name: "A GitHub Profile Generator in Material 3" })).toBeInTheDocument();
  });

  it("renders a labelled stack panel instead of an image when no screenshot exists", () => {
    render(<FeaturedWork projects={[generatorNoShot]} />);
    expect(screen.getByRole("img", { name: /React, Material 3/ })).toBeInTheDocument();
  });
});
