import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ContactForm } from "./ContactForm";

describe("ContactForm", () => {
  it("labels every field", () => {
    render(<ContactForm />);
    expect(screen.getByLabelText("Name")).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toBeInTheDocument();
    expect(screen.getByLabelText("Contacting About")).toBeInTheDocument();
    expect(screen.getByLabelText("Message")).toBeInTheDocument();
  });

  it("uses correct input types, modes and autocomplete", () => {
    render(<ContactForm />);
    const email = screen.getByLabelText("Email");
    expect(email).toHaveAttribute("type", "email");
    expect(email).toHaveAttribute("inputmode", "email");
    expect(email).toHaveAttribute("autocomplete", "email");
    expect(screen.getByLabelText("Name")).toHaveAttribute("autocomplete", "name");
  });

  it("has no axe violations", async () => {
    const { container } = render(<ContactForm />);
    const { default: axe } = await import("axe-core");
    const results = await axe.run(container);
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });

  it("shows inline errors and focuses the first invalid field on empty submit", () => {
    const { container } = render(<ContactForm />);
    fireEvent.submit(container.querySelector("form")!);
    expect(screen.getByText("Write the name to reply to.")).toBeInTheDocument();
    expect(screen.getByText(/Write an email address with an @/)).toBeInTheDocument();
    expect(document.activeElement).toBe(screen.getByLabelText("Name"));
  });

  it("focuses the select when it is the first invalid field", () => {
    const { container } = render(<ContactForm />);
    fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Ada" } });
    fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ada@example.com" } });
    fireEvent.submit(container.querySelector("form")!);
    expect(document.activeElement).toBe(screen.getByLabelText("Contacting About"));
  });

  it("builds a mailto link with subject and body on valid submit", () => {
    let clickedHref = "";
    const clickSpy = vi
      .spyOn(HTMLAnchorElement.prototype, "click")
      .mockImplementation(function (this: HTMLAnchorElement) {
        clickedHref = this.href;
      });
    try {
      const { container } = render(<ContactForm />);
      fireEvent.change(screen.getByLabelText("Name"), { target: { value: "Ada" } });
      fireEvent.change(screen.getByLabelText("Email"), { target: { value: "ada@example.com" } });
      fireEvent.change(screen.getByLabelText("Contacting About"), { target: { value: "role" } });
      fireEvent.change(screen.getByLabelText("Message"), { target: { value: "Hello about a role" } });
      fireEvent.submit(container.querySelector("form")!);
      expect(clickedHref).toContain("mailto:");
      expect(decodeURIComponent(clickedHref)).toContain("Hello about a role");
      expect(decodeURIComponent(clickedHref)).toContain("Portfolio contact (A role)");
    } finally {
      clickSpy.mockRestore();
    }
  });
});
