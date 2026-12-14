import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const css = ["tokens.css", "base.css", "components.css"]
  .map((name) => readFileSync(resolve(process.cwd(), "src/styles", name), "utf8"))
  .join("\n");

describe("shipped CSS guards (Web Interface Guidelines)", () => {
  it("honours prefers-reduced-motion", () => {
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
  });

  it("never uses transition: all", () => {
    expect(css).not.toMatch(/transition:\s*all/);
  });

  it("never removes outlines without a :focus-visible replacement", () => {
    expect(css).not.toMatch(/outline:\s*none/);
    expect(css).toContain(":focus-visible");
  });

  it("uses a light focus outline on inverted (dark) surfaces where the accent outline would vanish", () => {
    expect(css).toMatch(/\.footer[^{]*:focus-visible/);
    expect(css).toMatch(/--p-inv-ink/);
  });

  it("sets scroll-margin for anchored sections under the sticky header", () => {
    expect(css).toContain("scroll-margin-top");
  });

  it("keeps one filled button style - no low-contrast secondary button", () => {
    expect(css).not.toMatch(/\.btn--secondary/);
  });

  it("keeps card descriptions whole - no line clamp", () => {
    expect(css).not.toMatch(/\.card__desc[^{]*\{[^}]*line-clamp/);
  });

  it("does not virtualize the short project index", () => {
    expect(css).not.toMatch(/\.card\s*\{[^}]*content-visibility/);
  });

  const media820 = (css.split("@media (max-width: 820px)")[1] ?? "").split("@media")[0];
  it("hands the header to the menu button at 820px", () => {
    expect(media820).toMatch(/\.nav__toggle\s*\{[^}]*display:\s*inline-flex/);
    expect(media820).toMatch(/\.nav__links\s*\{[^}]*display:\s*none/);
  });
});
