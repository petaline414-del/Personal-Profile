import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Education from "./Education";

describe("Education", () => {
  it("renders both schools", () => {
    render(<Education />);
    expect(screen.getByText(/Nanyang Technological University/)).toBeInTheDocument();
    expect(screen.getByText(/Shanghai University/)).toBeInTheDocument();
  });
});
