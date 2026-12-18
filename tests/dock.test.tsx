import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import MobileDock from "@/components/layout/MobileDock";

const at = vi.hoisted(() => ({ path: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => at.path }));
afterEach(cleanup);

const here = () => document.querySelectorAll(".dock-btn[data-here]");

describe("the bottom menu", () => {
  it("has four pages and More, and lights the one that is open", () => {
    at.path = "/projects/medflix";
    render(<MobileDock />);
    const bar = screen.getByRole("navigation", { name: "Main pages" });
    expect(within(bar).getAllByRole("link").map((a) => a.textContent)).toEqual(["Home", "Work", "About", "Contact"]);
    expect(here()).toHaveLength(1);
    expect(here()[0].textContent).toBe("Work");
  });

  it("opens the other pages, and Escape puts them away and returns to the button", async () => {
    at.path = "/";
    render(<MobileDock />);
    const more = screen.getByRole("button", { name: "More" });
    fireEvent.click(more);
    expect(more.getAttribute("aria-expanded")).toBe("true");
    const pages = within(screen.getByRole("navigation", { name: "More pages" })).getAllByRole("link");
    expect(pages.map((a) => a.getAttribute("href"))).toEqual(["/skills", "/resume", "/certifications", "/education", "/design", "/gallery"]);
    fireEvent.keyDown(window, { key: "Escape" });
    await waitFor(() => expect(screen.queryByRole("navigation", { name: "More pages" })).toBeNull());
    expect(document.activeElement).toBe(more);
  });

  it("moves its light as soon as a page change starts", () => {
    at.path = "/";
    render(<MobileDock />);
    fireEvent(window, new CustomEvent("ezhil:leaving", { detail: "/education" }));
    expect(here()[0].textContent).toBe("More");
  });

  it("stays out of the admin pages", () => {
    at.path = "/admin";
    const { container } = render(<MobileDock />);
    expect(container.innerHTML).toBe("");
  });
});
