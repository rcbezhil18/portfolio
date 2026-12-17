"use client";

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { canAnimate, prefersStill, setStage } from "@/lib/motion/env";
import { rideWave } from "@/lib/motion/bar";
import { nextLight } from "@/lib/motion/light";
import { nameOf } from "@/lib/motion/route-names";

const SOFT = "cubic-bezier(0.7, 0, 0.2, 1)";
const RISE = "cubic-bezier(0.16, 0.84, 0.24, 1)";
const LETTER = "cubic-bezier(0.2, 0.8, 0.2, 1)";
/** Beyond the screen edge, with room for the curve. */
const BELOW = "translateY(calc(100% + 15vh))";
const ABOVE = "translateY(calc(-100% - 15vh))";

const pause = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const twoFrames = () =>
  new Promise<void>((r) => requestAnimationFrame(() => requestAnimationFrame(() => r())));

function onScreen(el: Element) {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
}

/** Ask for an animated page change from code (search palette, terminal). */
export function navigateTo(href: string) {
  window.dispatchEvent(new CustomEvent("ezhil:navigate", { detail: href }));
}

/**
 * Page changes. Ordinary links send a curved wave up the screen with the name of the
 * next page on it, under the navigation bar; the old page drifts off and the new one
 * rises behind it. It runs on the compositor, so it stays smooth while the new page
 * is being built underneath. Links marked
 * data-morph="<project>" carry that project's picture to the next page instead.
 */
export default function RouteStage() {
  const router = useRouter();
  const pathname = usePathname();
  const boxRef = useRef<HTMLDivElement>(null);
  const arrived = useRef<(() => void) | null>(null);
  const busy = useRef(false);

  useLayoutEffect(() => {
    arrived.current?.();
    arrived.current = null;
  }, [pathname]);

  const push = useCallback(
    (href: string) => {
      const landed = new Promise<void>((r) => {
        arrived.current = r;
      });
      router.push(href);
      return Promise.race([landed, pause(3500)]);
    },
    [router]
  );

  const byWave = useCallback(
    async (href: string) => {
      const box = boxRef.current;
      const [light, ink] = box ? Array.from(box.querySelectorAll("i")) : [];
      const word = box?.querySelector("b > span");
      if (!box || !light || !ink || !word) return void router.push(href);
      const played: Animation[] = [];
      const move = (el: Element, from: string, to: string, delay: number, duration: number, easing = SOFT) => {
        const a = el.animate([{ transform: from }, { transform: to }], { delay, duration, easing, fill: "both" });
        played.push(a);
        return a.finished;
      };
      const letters = Array.from(nameOf(href), (ch) => {
        const span = document.createElement("span");
        span.textContent = ch;
        return span;
      });
      word.replaceChildren(...letters);
      box.style.setProperty("--n", String(letters.length)); // longer names are set smaller
      nextLight();
      box.hidden = false;
      const bar = rideWave();
      const page = document.querySelectorAll("#main-content, .site-foot");
      const drift = Array.from(page, (el) =>
        el.animate([{ transform: "none" }, { transform: "translateY(-11vh)" }], { duration: 700, easing: SOFT, fill: "both" })
      );
      bar.up();
      try {
        const named = letters.map((el, i) => move(el, "translateY(125%)", "none", 300 + i * 24, 460, LETTER));
        void move(light, BELOW, "none", 0, 560);
        await move(ink, BELOW, "none", 110, 580);
        setStage("closed");
        await Promise.all([push(href), Promise.all(named)]);
        window.scrollTo(0, 0);
        drift.forEach((a) => a.cancel());
        await twoFrames();
        await pause(90);
        bar.away();
        page.forEach((el) =>
          played.push(el.animate([{ transform: "translateY(17vh)" }, { transform: "none" }], { delay: 90, duration: 900, easing: RISE, fill: "backwards" }))
        );
        letters.forEach((el, i) => void move(el, "none", "translateY(-125%)", i * 12, 300, "cubic-bezier(0.6, 0, 0.8, 0.3)"));
        setTimeout(() => setStage("open"), 330);
        void move(ink, "none", ABOVE, 90, 640);
        await move(light, "none", ABOVE, 190, 640);
      } finally {
        setStage("open");
        box.hidden = true;
        bar.end();
        // The page settles a moment after the wave has gone; everything else is put back now.
        const settling = played.filter((a) => a.playState === "running");
        [...played, ...drift].forEach((a) => settling.includes(a) || a.cancel());
        void Promise.allSettled(settling.map((a) => a.finished)).then(() => window.dispatchEvent(new Event("scroll")));
      }
    },
    [push, router]
  );

  const byPicture = useCallback(
    async (href: string, id: string, from: HTMLElement) => {
      const html = document.documentElement;
      const back = !/\/projects\/./.test(href);
      let to: HTMLElement | undefined;
      html.dataset.vt = "shot";
      from.style.setProperty("view-transition-name", "shot");
      const change = document.startViewTransition(async () => {
        from.style.removeProperty("view-transition-name");
        await push(href);
        const found = Array.from(document.querySelectorAll<HTMLElement>(`[data-shot="${CSS.escape(id)}"]`));
        to = found[0];
        if (!to) return;
        if (back) to.scrollIntoView({ block: "center", behavior: "instant" });
        else window.scrollTo(0, 0);
        // It arrives already open, so its own entrance is not needed.
        to.setAttribute("data-in", "");
        to.removeAttribute("data-reveal");
        to.style.setProperty("view-transition-name", "shot");
        const img = to.querySelector("img");
        if (img) await Promise.race([img.decode().catch(() => {}), pause(500)]);
      });
      try {
        await change.finished;
      } finally {
        to?.style.removeProperty("view-transition-name");
        delete html.dataset.vt;
      }
    },
    [push]
  );

  const go = useCallback(
    async (href: string, link?: Element | null) => {
      if (busy.current) return;
      busy.current = true;
      // The bar marks the new page at once, before the wave has reached it.
      window.dispatchEvent(new CustomEvent("ezhil:leaving", { detail: href.split(/[?#]/)[0] }));
      try {
        const id = link?.closest<HTMLElement>("[data-morph]")?.dataset.morph;
        const from = id
          ? Array.from(document.querySelectorAll<HTMLElement>(`[data-shot="${CSS.escape(id)}"]`)).find(onScreen)
          : undefined;
        if (id && from && "startViewTransition" in document) await byPicture(href, id, from);
        else await byWave(href);
      } finally {
        busy.current = false;
        window.dispatchEvent(new Event("ezhil:arrived"));
      }
    },
    [byWave, byPicture]
  );

  useEffect(() => {
    const plain = (href: string) => prefersStill() || !canAnimate() || href.split(/[?#]/)[0] === window.location.pathname;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest("a");
      const href = link?.getAttribute("href");
      if (!link || !href?.startsWith("/") || href.startsWith("//")) return;
      if ((link.target && link.target !== "_self") || link.hasAttribute("download")) return;
      if (/\.[a-z0-9]{2,5}($|[?#])/i.test(href) || plain(href)) return;
      e.preventDefault(); // next/link stands down when the event is already handled
      void go(href, link);
    };
    const onAsk = (e: Event) => {
      const href = (e as CustomEvent<string>).detail;
      if (plain(href)) router.push(href);
      else void go(href);
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("ezhil:navigate", onAsk);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("ezhil:navigate", onAsk);
    };
  }, [go, router]);

  return (
    <div ref={boxRef} className="wave" aria-hidden="true" hidden>
      <i className="wave-light" />
      <i className="wave-ink" />
      <b>
        <span />
      </b>
    </div>
  );
}
