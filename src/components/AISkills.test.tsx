import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import AISkills from "./AISkills";

describe("AISkills", () => {
  it("renders the four Claude Code skills", () => {
    render(<AISkills />);
    for (const name of ["superpowers", "ui-ux-pro-max", "caveman", "travel-memory-sticker-card"]) {
      expect(screen.getAllByText(name).length).toBeGreaterThan(0);
    }
  });

  it("renders the four AI tools", () => {
    render(<AISkills />);
    for (const tool of ["Claude Code", "ChatGPT", "Gemini", "DeepSeek"]) {
      expect(screen.getAllByText(tool).length).toBeGreaterThan(0);
    }
  });
});
