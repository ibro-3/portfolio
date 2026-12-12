import { describe, expect, it } from "vitest";
import { pickCurrentSection } from "./useCurrentSection";

const entries = [
  { id: "work", top: 900 },
  { id: "mobile", top: 1800 },
  { id: "projects", top: 2700 },
];

describe("pickCurrentSection", () => {
  it("returns the last section whose top is above the probe line", () => {
    expect(pickCurrentSection(entries, 0)).toBeNull();
    expect(pickCurrentSection(entries, 950)).toBe("work");
    expect(pickCurrentSection(entries, 1800)).toBe("mobile");
    expect(pickCurrentSection(entries, 5000)).toBe("projects");
  });
  it("returns null when there are no sections", () => {
    expect(pickCurrentSection([], 100)).toBeNull();
  });
});
