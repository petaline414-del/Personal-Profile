import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Hero from "./Hero";

describe("Hero", () => {
  it("renders the tagline", () => {
    render(<Hero />);
    expect(screen.getByText(/Overseas brand marketer/)).toBeInTheDocument();
  });
});
