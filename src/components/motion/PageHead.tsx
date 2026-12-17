import type { ReactNode } from "react";
import { Reveal, Rise } from "./Reveal";

/** Opening of every inner page. */
export default function PageHead({
  title,
  lede,
  children,
}: {
  title: string;
  lede?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <header className="wrap page-top page-head">
      <Rise as="h1" className="d1" text={title} />
      {(lede || children) && (
        <div className="page-head-row">
          {lede && (
            <Reveal as="p" className="lede" delay={180}>
              {lede}
            </Reveal>
          )}
          {children && <Reveal delay={260}>{children}</Reveal>}
        </div>
      )}
    </header>
  );
}
