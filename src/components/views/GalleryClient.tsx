"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { getGallery, type GalleryItem } from "@/lib/supabase";
import { CURATED_GALLERY } from "@/data/curated-v1-seed";
import { shotOf } from "@/data/project-visuals";
import { EmptyState } from "@/components/ui/EmptyState";
import Lightbox from "@/components/ui/Lightbox";
import PageHead from "@/components/motion/PageHead";
import { Shot } from "@/components/motion/Reveal";
import Tabs from "@/components/motion/Tabs";

const TABS = [
  { value: "All", label: "All" },
  { value: "project", label: "Projects" },
  { value: "certificate", label: "Certificates" },
  { value: "achievement", label: "Photos and prizes" },
];

export default function GalleryClient({
  initialItems = CURATED_GALLERY,
}: {
  initialItems?: GalleryItem[];
}) {
  const [items, setItems] = useState<GalleryItem[]>(initialItems);
  const [category, setCategory] = useState("All");
  const [viewing, setViewing] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    getGallery().then((data) => {
      if (active) setItems(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = items.filter((item) => category === "All" || item.category === category);

  return (
    <>
      <PageHead title="Gallery" lede="Photos, certificates and screens from my projects." />
      <div className="wrap filter-row">
        <Tabs id="gallery" label="Filter gallery" items={TABS} value={category} onChange={setCategory} />
      </div>

      <div className="wrap pb-28">
        {filtered.length === 0 ? (
          <EmptyState
            title="No Gallery Items"
            description="Choose another group to see more."
            actionLabel="Show All Media"
            onAction={() => setCategory("All")}
          />
        ) : (
          <div className="tiles">
            <AnimatePresence mode="popLayout" initial={false}>
              {filtered.map((item, i) => (
                <motion.figure
                  key={item.id}
                  layout="position"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.4, ease: [0.3, 0.7, 0.2, 1] }}
                >
                  <button
                    type="button"
                    className="tile"
                    data-cursor="Open"
                    data-thumb={i}
                    aria-label={`View ${item.title}`}
                    onClick={() => setViewing(i)}
                  >
                    <Shot look="stairs" src={shotOf(item.imageUrl).src} alt={item.title} delay={(i % 3) * 90} eager={i < 3} />
                  </button>
                  <figcaption>{item.title}</figcaption>
                </motion.figure>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {viewing !== null && (
        <Lightbox
          items={filtered.map((f) => ({ src: shotOf(f.imageUrl).src, title: f.title }))}
          index={viewing}
          onIndex={setViewing}
          onClose={() => setViewing(null)}
        />
      )}
    </>
  );
}
