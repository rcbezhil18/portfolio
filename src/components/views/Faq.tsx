"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Rise } from "@/components/motion/Reveal";
import { flipBelow } from "@/lib/motion/flip";
import { SITE_FAQS } from "@/lib/seo";

/** Questions that open one at a time; the rows below glide to their new place. */
export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="faq-heading" className="wrap band faq">
      <Rise id="faq-heading" className="d2" text="Common questions" />
      <div className="faq-list">
        {SITE_FAQS.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.question} className={`faq-item ${isOpen ? "open" : ""}`}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`faq-panel-${i}`}
                aria-label={item.question}
                onClick={(e) => {
                  const row = e.currentTarget.parentElement;
                  const change = () => setOpen(isOpen ? null : i);
                  // Glide from the first row that changes size.
                  const rows = row?.parentElement?.children;
                  const first = rows && open !== null && open < i ? (rows[open] as HTMLElement) : row;
                  if (first) flipBelow(first, change);
                  else change();
                }}
              >
                <span className="d4 display">{item.question}</span>
                <Plus aria-hidden="true" />
              </button>
              <div id={`faq-panel-${i}`} hidden={!isOpen} className="faq-a">
                <p>{item.answer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
