"use client";

import { motion } from "framer-motion";

/** Filter row whose brass marker glides to the new choice. */
export default function Tabs({
  id,
  items,
  value,
  onChange,
  label,
}: {
  id: string;
  items: { value: string; label: string }[];
  value: string;
  onChange: (next: string) => void;
  label: string;
}) {
  return (
    <div role="group" aria-label={label} className="tabs">
      {items.map((item) => (
        <button
          key={item.value}
          type="button"
          className="tab"
          aria-pressed={item.value === value}
          onClick={(e) => {
            onChange(item.value);
            e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
          }}
        >
          {item.value === value && (
            <motion.i layoutId={`tab-${id}`} transition={{ duration: 0.4, ease: [0.3, 0.7, 0.2, 1] }} />
          )}
          <span>{item.label}</span>
        </button>
      ))}
    </div>
  );
}
