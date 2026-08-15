import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Navbar from "./Navbar";

describe("Navbar", () => {
  it("renders all section links", () => {
    render(<Navbar />);
    for (const label of ["About", "Education", "Experience", "Work", "AI", "Contact"]) {
      expect(screen.getByText(label)).toBeInTheDocument();
    }
  });
});
