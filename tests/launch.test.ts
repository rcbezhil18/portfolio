import { existsSync, statSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buildPageMetadata, clip, DEFAULT_OG_IMAGE } from "@/lib/seo";

describe("shared links and search results", () => {
  it("has a sharing picture light enough for chat apps", () => {
    const file = `public${DEFAULT_OG_IMAGE}`;
    expect(existsSync(file)).toBe(true);
    expect(statSync(file).size).toBeLessThan(300 * 1024);
  });

  it("cuts descriptions between words", () => {
    expect(clip("short")).toBe("short");
    const cut = clip("one two three four five six seven", 20);
    expect(cut).toBe("one two three four…");
    expect(cut.length).toBeLessThanOrEqual(20);
  });

  it("adds the name to short titles, and leaves the others as they are", () => {
    const title = (t: string) => buildPageMetadata({ title: t, description: "", path: "/x" }).title;
    expect(title("Education")).toBe("Education");
    expect(title("Resume of Ezhilarasan M")).toEqual({ absolute: "Resume of Ezhilarasan M" });
    const long = "A title that is already long enough on its own";
    expect(title(long)).toEqual({ absolute: long });
  });
});
