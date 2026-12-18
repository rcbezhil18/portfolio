import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import MobileDock from "@/components/layout/MobileDock";
import SiteHeader from "@/components/layout/SiteHeader";

const at = vi.hoisted(() => ({ path: "/" }));
vi.mock("next/navigation", () => ({ usePathname: () => at.path }));
afterEach(cleanup);

const here = () => document.querySelectorAll(".dock-btn[data-here]");

describe("the bottom menu", () => {
  it("has four pages and More, and marks the one that is open", () => {
    at.path = "/projects/medflix";
    render(<MobileDock />);
    const bar = screen.getByRole("navigation", { name: "Main pages" });
    expect(within(bar).getAllByRole("link").map((a) => a.textContent)).toEqual(["Home", "Projects", "About", "Contact"]);
    expect(here()).toHaveLength(1);
    expect(here()[0].textContent).toBe("Projects");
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

  it("moves its capsule as soon as a page change starts", () => {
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

describe("the crystal of both bars", () => {
  const css = readFileSync("src/styles/glass.css", "utf8");

  it("says ezhil.tech at the top, and no name", () => {
    at.path = "/projects";
    render(<SiteHeader onTerminalOpen={() => {}} onPaletteOpen={() => {}} />);
    expect(document.querySelector(".brand-link")?.textContent).toBe("ezhil.tech");
  });

  it("gives iPhones the same blur as everyone, in plain values", () => {
    const apple = [...css.matchAll(/^\s*-webkit-backdrop-filter: (.+);$/gm)].map((m) => m[1]);
    const rest = [...css.matchAll(/^\s*backdrop-filter: (.+);$/gm)].map((m) => m[1]);
    expect(rest).toHaveLength(2);
    expect(apple).toEqual(rest);
    expect(rest.join()).not.toContain("var(");
  });

  it("has plain bars for browsers without blur and for people who ask for them", () => {
    expect(css).toContain("@supports not");
    expect(css).toContain("prefers-reduced-transparency");
  });
});
