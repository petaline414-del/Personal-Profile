import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Hero from "./Hero";

describe("Hero", () => {
  it("highlights AI and liberal-arts", () => {
    render(<Hero />);
    expect(screen.getByText("AI")).toBeInTheDocument();
    expect(screen.getByText("liberal-arts")).toBeInTheDocument();
  });

  it("renders key words of the sentence", () => {
    const { container } = render(<Hero />);
    expect(container.textContent).toContain("Hi,");
    expect(container.textContent).toContain("Jingjing.");
    expect(container.textContent).toContain("explore.");
  });

  it("exposes the full sentence as an accessible label", () => {
    render(<Hero />);
    const heading = screen.getByRole("heading", {
      name: "Hi, I'm Jingjing. Using AI to push the boundaries of what a liberal-arts mind can explore.",
    });
    expect(heading).toBeInTheDocument();
  });
});
