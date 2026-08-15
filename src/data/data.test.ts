import { describe, it, expect } from "vitest";
import { experiences } from "./experience";
import { educations } from "./education";
import { projects } from "./projects";
import { skillGroups, aiTools } from "./skills";

describe("content data", () => {
  it("has 4 experiences with non-empty bullets", () => {
    expect(experiences).toHaveLength(4);
    for (const e of experiences) {
      expect(e.company).toBeTruthy();
      expect(e.bullets.length).toBeGreaterThan(0);
    }
  });
  it("has 2 education entries and 3 projects", () => {
    expect(educations).toHaveLength(2);
    expect(projects).toHaveLength(3);
  });
  it("has at least one AI tool listed", () => {
    expect(aiTools.length).toBeGreaterThan(0);
  });
});
