import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Experience from "./Experience";

describe("Experience", () => {
  it("renders all four companies", () => {
    render(<Experience />);
    expect(screen.getByText("Insta360")).toBeInTheDocument();
    expect(screen.getByText(/Transsion/)).toBeInTheDocument();
    expect(screen.getByText(/Titanium/)).toBeInTheDocument();
    expect(screen.getByText(/Deckers/)).toBeInTheDocument();
  });
});
