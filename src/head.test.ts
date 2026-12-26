import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const html = readFileSync(resolve(process.cwd(), "index.html"), "utf8");

describe("head metadata", () => {
  it("shares an absolute og:image", () => {
    expect(html).toMatch(
      /property="og:image"\s+content="https:\/\/ibro-3\.github\.io\/portfolio\/share\.jpg"/,
    );
  });
  it("declares a canonical URL and og:url", () => {
    expect(html).toMatch(/<link rel="canonical" href="https:\/\/ibro-3\.github\.io\/portfolio\/" \/>/);
    expect(html).toMatch(/property="og:url"\s+content="https:\/\/ibro-3\.github\.io\/portfolio\/"/);
  });
});
