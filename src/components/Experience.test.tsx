import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Experience from "./Experience";

describe("Experience", () => {
  it("renders four flip cards", () => {
    render(<Experience />);
    expect(screen.getAllByRole("button")).toHaveLength(4);
  });

  it("renders brand images on the front", () => {
    render(<Experience />);
    expect(screen.getByRole("img", { name: "Insta360" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Transsion (Oraimo)" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Tec-do" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "Deckers Brands (HOKA)" })).toBeInTheDocument();
  });

  it("renders company names on both faces", () => {
    render(<Experience />);
    expect(screen.getAllByText("Insta360").length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Transsion/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Tec-do/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/Deckers/).length).toBeGreaterThan(0);
  });

  it("flips on click", () => {
    render(<Experience />);
    const card = screen.getAllByRole("button")[0];
    expect(card).toHaveAttribute("aria-pressed", "false");
    fireEvent.click(card);
    expect(card).toHaveAttribute("aria-pressed", "true");
  });
});
