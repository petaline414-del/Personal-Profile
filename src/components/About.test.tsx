import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import About from "./About";

describe("About", () => {
  it("renders the section heading and positioning", () => {
    render(<About />);
    expect(screen.getByRole("heading", { name: "About Me" })).toBeInTheDocument();
    expect(screen.getByText(/brand marketer focused on overseas markets/i)).toBeInTheDocument();
  });

  it("renders the life photo collage", () => {
    render(<About />);
    for (let i = 1; i <= 5; i++) {
      expect(screen.getByAltText(`Life ${i}`)).toBeInTheDocument();
    }
  });
});
