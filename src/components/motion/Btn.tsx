import Link from "next/link";
import type { ReactNode } from "react";

/** Label that rolls on hover. */
export function Roll({ children }: { children: string }) {
  return (
    <span className="roll">
      <span data-t={children}>{children}</span>
    </span>
  );
}

type Common = {
  label: string;
  icon?: ReactNode;
  tone?: "line" | "brass" | "velvet";
  small?: boolean;
  className?: string;
};

type BtnProps = Common &
  (
    | ({ href: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "href" | "children">)
    | ({ href?: undefined } & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "children">)
  );

export default function Btn({ label, icon, tone = "line", small, className = "", ...rest }: BtnProps) {
  const cls = `btn ${tone === "line" ? "" : `btn-${tone}`} ${small ? "btn-sm" : ""} ${className}`;
  const inner = (
    <>
      <Roll>{label}</Roll>
      {icon}
    </>
  );
  if (rest.href !== undefined) {
    const { href, ...a } = rest;
    const outside = !href.startsWith("/") || a.target === "_blank" || a.download !== undefined;
    return outside ? (
      <a href={href} className={cls} {...a}>
        {inner}
      </a>
    ) : (
      <Link href={href} className={cls} {...a}>
        {inner}
      </Link>
    );
  }
  const { href: _unused, type = "button", ...b } = rest;
  void _unused;
  return (
    <button type={type} className={cls} {...b}>
      {inner}
    </button>
  );
}
