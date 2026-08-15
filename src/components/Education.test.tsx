import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Education from "./Education";

describe("Education", () => {
  it("renders both schools", () => {
    render(<Education />);
    expect(screen.getByText(/Nanyang Technological University/)).toBeInTheDocument();
    expect(screen.getByText(/Shanghai University/)).toBeInTheDocument();
  });

  it("renders the campus life photo gallery", () => {
    render(<Education />);
    const images = screen.getAllByRole("img");
    expect(images.length).toBeGreaterThanOrEqual(5);
    for (let i = 1; i <= 5; i++) {
      expect(screen.getByAltText(`Campus life ${i}`)).toBeInTheDocument();
    }
  });
});
