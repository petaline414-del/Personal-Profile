import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Hero from "./Hero";

describe("Hero", () => {
  it("renders the full sentence", () => {
    const { container } = render(<Hero />);
    expect(container.textContent).toContain("Hi, I'm Jingjing.");
    expect(container.textContent).toContain("liberal-arts mind can explore.");
  });

  it("highlights AI and liberal-arts", () => {
    render(<Hero />);
    expect(screen.getByText("AI")).toBeInTheDocument();
    expect(screen.getByText("liberal-arts")).toBeInTheDocument();
  });
});
