import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Contact from "./Contact";

describe("Contact", () => {
  it("renders email and phone", () => {
    render(<Contact />);
    expect(screen.getByText("mjj8989414@163.com")).toBeInTheDocument();
    expect(screen.getByText("+86 18378073061")).toBeInTheDocument();
  });

  it("renders footer copyright", () => {
    render(<Contact />);
    expect(screen.getByText(/Built with AI collaboration/)).toBeInTheDocument();
  });
});
