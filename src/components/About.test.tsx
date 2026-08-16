import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import About from "./About";

describe("About", () => {
  it("renders the section heading and positioning", () => {
    render(<About />);
    expect(screen.getByRole("heading", { name: "About Me" })).toBeInTheDocument();
    expect(screen.getByText(/brand marketer focused on overseas markets/i)).toBeInTheDocument();
  });

  it("renders the six draggable tags", () => {
    render(<About />);
    for (const tag of ["Outgoing", "Approachable", "Travel Lover", "Foodie", "Curious", "Thoughtful"]) {
      expect(screen.getByRole("button", { name: tag })).toBeInTheDocument();
    }
  });

  it("renders the drop zone with prompt and counter", () => {
    render(<About />);
    expect(screen.getByText("Drag tags here ✨")).toBeInTheDocument();
    expect(screen.getByText("0/6")).toBeInTheDocument();
  });

  it("renders the life photo collage", () => {
    render(<About />);
    for (let i = 1; i <= 5; i++) {
      expect(screen.getByAltText(`Life ${i}`)).toBeInTheDocument();
    }
  });
});
