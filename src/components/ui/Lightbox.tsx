"use client";

import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { canAnimate, prefersStill } from "@/lib/motion/env";
import { lockScroll } from "@/lib/motion/scroll";

export interface LightboxItem {
  src: string;
  title: string;
}

/**
 * Picture viewer that grows out of the thumbnail that was clicked and shrinks
 * back into it. Thumbnails are found by [data-thumb="<index>"].
 */
export default function Lightbox({
  items,
  index,
  onIndex,
  onClose,
}: {
  items: LightboxItem[];
  index: number;
  onIndex: (next: number) => void;
  onClose: () => void;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const leaving = useRef(false);
  const now = useRef(index);
  useEffect(() => {
    now.current = index;
  }, [index]);

  const fromThumb = useCallback(() => {
    const thumb = document.querySelector<HTMLElement>(`[data-thumb="${now.current}"]`);
    const img = imgRef.current;
    if (!thumb || !img || prefersStill() || !canAnimate()) return null;
    const a = thumb.getBoundingClientRect();
    const b = img.getBoundingClientRect();
    if (!b.width || a.bottom < 0 || a.top > window.innerHeight) return null;
    const scale = a.width / b.width;
    return {
      transform: `translate(${a.left + a.width / 2 - b.left - b.width / 2}px, ${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${scale})`,
      opacity: 0.4,
    };
  }, []);

  const close = useCallback(() => {
    if (leaving.current) return;
    leaving.current = true;
    const start = fromThumb();
    if (!start || !imgRef.current || !rootRef.current) return onClose();
    rootRef.current.animate([{ backgroundColor: "rgb(6 3 12 / 0.92)" }, { backgroundColor: "rgb(6 3 12 / 0)" }], {
      duration: 300,
      fill: "forwards",
    });
    imgRef.current.animate([{ transform: "none", opacity: 1 }, start], {
      duration: 320,
      easing: "cubic-bezier(0.5, 0, 0.2, 1)",
      fill: "forwards",
    }).onfinish = onClose;
  }, [fromThumb, onClose]);

  const step = useCallback(
    (by: number) => {
      const next = (now.current + by + items.length) % items.length;
      onIndex(next);
      if (!prefersStill() && canAnimate()) {
        imgRef.current?.animate(
          [{ transform: `translateX(${by * 60}px)`, opacity: 0 }, { transform: "none", opacity: 1 }],
          { duration: 380, easing: "cubic-bezier(0.16, 0.84, 0.24, 1)" }
        );
      }
    },
    [items.length, onIndex]
  );

  useEffect(() => {
    const unlock = lockScroll();
    const before = document.activeElement as HTMLElement | null;
    rootRef.current?.querySelector<HTMLElement>("button")?.focus({ preventScroll: true });
    const img = imgRef.current;
    const grow = () => {
      const start = fromThumb();
      if (start) {
        img?.animate([start, { transform: "none", opacity: 1 }], {
          duration: 420,
          easing: "cubic-bezier(0.16, 0.84, 0.24, 1)",
        });
      }
    };
    if (img?.complete) grow();
    else img?.addEventListener("load", grow, { once: true });
    return () => {
      unlock();
      before?.focus({ preventScroll: true });
    };
  }, [fromThumb]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (items.length > 1 && e.key === "ArrowRight") step(1);
      if (items.length > 1 && e.key === "ArrowLeft") step(-1);
      if (e.key === "Tab" && rootRef.current) {
        const stops = Array.from(rootRef.current.querySelectorAll<HTMLElement>("button"));
        const at = stops.indexOf(document.activeElement as HTMLElement);
        e.preventDefault();
        stops[(at + (e.shiftKey ? -1 : 1) + stops.length) % stops.length]?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close, step, items.length]);

  const item = items[index];
  if (!item) return null;
  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      data-lenis-prevent
      className="lightbox on-velvet"
      onClick={close}
    >
      <img ref={imgRef} src={item.src} alt={item.title} onClick={(e) => e.stopPropagation()} />
      <div className="lightbox-bar" onClick={(e) => e.stopPropagation()}>
        <p>
          {item.title}
          {items.length > 1 && (
            <span className="small">
              {index + 1} of {items.length}
            </span>
          )}
        </p>
        <div className="flex gap-2">
          {items.length > 1 && (
            <>
              <button type="button" className="icon-btn" aria-label="Previous picture" onClick={() => step(-1)}>
                <ChevronLeft aria-hidden="true" />
              </button>
              <button type="button" className="icon-btn" aria-label="Next picture" onClick={() => step(1)}>
                <ChevronRight aria-hidden="true" />
              </button>
            </>
          )}
          <button type="button" className="icon-btn" aria-label="Close picture" onClick={close}>
            <X aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
