import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Contact from "./Contact";

describe("Contact", () => {
  it("renders the contact section content", () => {
    render(<Contact />);
    expect(screen.getByText("EXPLORATION & CONTACT")).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: /Let's Talk/ })).toBeInTheDocument();
    expect(screen.getByText(/overseas brand marketing roles/i)).toBeInTheDocument();
  });

  it("renders three action buttons", () => {
    render(<Contact />);
    expect(screen.getByRole("link", { name: "Email Me" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Copy Email" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "View Resume" })).toBeInTheDocument();
  });

  it("renders the closing line and footer", () => {
    render(<Contact />);
    expect(screen.getByText(/next chapter/)).toBeInTheDocument();
    expect(screen.getByText(/Built with AI collaboration/)).toBeInTheDocument();
  });
});
