"use client";

import { useEffect } from "react";
import { hasFinePointer, prefersStill } from "@/lib/motion/env";
import { setLenis } from "@/lib/motion/scroll";

/** Light smoothing for mouse and trackpad. Phones keep their own native scroll. */
export default function SmoothScroll() {
  useEffect(() => {
    if (!hasFinePointer() || prefersStill()) return;
    let frame = 0;
    let gone = false;
    let destroy = () => {};
    void import("lenis").then(({ default: Lenis }) => {
      if (gone) return;
      const lenis = new Lenis({
        lerp: 0.12,
        anchors: true,
        prevent: (node) => Boolean(node.closest?.("[data-lenis-prevent]")),
      });
      setLenis(lenis);
      const tick = (t: number) => {
        lenis.raf(t);
        frame = requestAnimationFrame(tick); // paused by the browser in hidden tabs
      };
      frame = requestAnimationFrame(tick);
      destroy = () => lenis.destroy();
    });
    return () => {
      gone = true;
      cancelAnimationFrame(frame);
      setLenis(null);
      destroy();
    };
  }, []);
  return null;
}
