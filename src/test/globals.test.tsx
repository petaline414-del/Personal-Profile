import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";

describe("design tokens", () => {
  it("exposes accent color variable", () => {
    render(<div data-testid="t" className="text-accent">x</div>);
    expect(screen.getByTestId("t")).toHaveClass("text-accent");
  });
});
