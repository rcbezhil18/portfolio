"use client";

import { useEffect, useRef, type CSSProperties, type ElementType, type ReactNode } from "react";
import { observeReveal } from "@/lib/motion/reveal";

function useReveal<T extends Element>() {
  const ref = useRef<T>(null);
  useEffect(() => (ref.current ? observeReveal(ref.current) : undefined), []);
  return ref;
}

const wait = (delay?: number) => (delay ? ({ "--d": `${delay}ms` } as CSSProperties) : undefined);

/** Text, lists and blocks: a short rise and fade. */
export function Reveal({
  as: Tag = "div",
  delay,
  className,
  children,
  ...rest
}: {
  as?: ElementType;
  delay?: number;
  className?: string;
  children?: ReactNode;
  [key: string]: unknown;
}) {
  const ref = useReveal<HTMLElement>();
  return (
    <Tag ref={ref} data-reveal="up" className={className} style={wait(delay)} {...rest}>
      {children}
    </Tag>
  );
}

/** Headings: each line rises from behind a straight cut edge. */
export function Rise({
  as: Tag = "h2",
  text,
  delay,
  className = "",
  ...rest
}: {
  as?: ElementType;
  text: string;
  delay?: number;
  className?: string;
  [key: string]: unknown;
}) {
  const ref = useReveal<HTMLElement>();
  const words = text.split(" ");
  return (
    <Tag ref={ref} className={`display rise ${className}`} style={wait(delay)} {...rest}>
      {words.map((word, i) => (
        <span key={i}>
          <span className="w">
            <span>{word}</span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </span>
      ))}
    </Tag>
  );
}

/** Hairline that draws itself from the left. */
export function Rule({ className = "", delay }: { className?: string; delay?: number }) {
  const ref = useReveal<HTMLHRElement>();
  return <hr ref={ref} data-reveal="rule" className={`rule ${className}`} style={wait(delay)} />;
}

/**
 * Pictures. "window" opens from a small rounded window while the picture settles back;
 * "stairs" uncovers it in steps, for grids of many pictures.
 */
export function Shot({
  src,
  srcSet,
  sizes,
  alt,
  className = "",
  delay,
  shotId,
  eager = false,
  plain = false,
  look = "window",
  imgClassName,
  style,
  children,
}: {
  /** Leave out when a drawing is passed as children. */
  src?: string;
  srcSet?: string;
  sizes?: string;
  alt?: string;
  className?: string;
  delay?: number;
  /** Shared id, so the same picture can travel between two pages. */
  shotId?: string;
  eager?: boolean;
  /** No entrance of its own. */
  plain?: boolean;
  look?: "window" | "stairs";
  imgClassName?: string;
  style?: CSSProperties;
  children?: ReactNode;
}) {
  const ref = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      data-reveal={plain ? undefined : look}
      data-shot={shotId}
      className={`shot ${className}`}
      style={{ ...wait(delay), ...style }}
    >
      <div className="settle">
        <div className="zoom">
          {children ?? (
            <img
              src={src}
              srcSet={srcSet}
              sizes={sizes}
              alt={alt ?? ""}
              className={imgClassName}
              loading={eager ? "eager" : "lazy"}
              fetchPriority={eager ? "high" : undefined}
              decoding="async"
              onError={(e) => {
                e.currentTarget.style.visibility = "hidden";
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
