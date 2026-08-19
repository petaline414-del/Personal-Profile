import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Portfolio from "./Portfolio";

describe("Portfolio", () => {
  it("renders three project cards", () => {
    render(<Portfolio />);
    expect(screen.getByText(/Brandstorm 2025/)).toBeInTheDocument();
    expect(screen.getByText(/Universe Challenge/)).toBeInTheDocument();
    expect(screen.getByText(/Youyi C Cup/)).toBeInTheDocument();
  });

  it("renders each project award", () => {
    render(<Portfolio />);
    expect(screen.getByText(/National Top 100/)).toBeInTheDocument();
    expect(screen.getByText(/Marketing track Top 30/)).toBeInTheDocument();
    expect(screen.getByText(/National Top 30/)).toBeInTheDocument();
  });
});
