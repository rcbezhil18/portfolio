"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import { getGallery, type GalleryItem } from "@/lib/supabase";
import { CURATED_GALLERY } from "@/data/curated-v1-seed";
import { EmptyState } from "@/components/ui/EmptyState";
import MediaFrame from "@/components/ui/MediaFrame";

const categories = ["All", "project", "certificate", "achievement"];

export default function GalleryClient({
  initialItems = CURATED_GALLERY,
}: {
  initialItems?: GalleryItem[];
}) {
  const [items, setItems] = useState<GalleryItem[]>(initialItems);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    getGallery().then((data) => {
      if (active) setItems(data);
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = items.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  const selectedIndex = selectedImage
    ? filtered.findIndex((item) => item.imageUrl === selectedImage)
    : -1;

  useEffect(() => {
    if (!selectedImage) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedImage(null);
      if (e.key === "ArrowRight" && filtered.length > 1) {
        const nextIdx = (selectedIndex + 1) % filtered.length;
        setSelectedImage(filtered[nextIdx]?.imageUrl ?? null);
      }
      if (e.key === "ArrowLeft" && filtered.length > 1) {
        const prevIdx = (selectedIndex - 1 + filtered.length) % filtered.length;
        setSelectedImage(filtered[prevIdx]?.imageUrl ?? null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedImage, selectedIndex, filtered]);

  return (
    <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-6 sm:py-12 space-y-6 sm:space-y-12 select-none">
      <div className="text-center space-y-2 sm:space-y-3">
        <p className="text-[11px] sm:text-xs uppercase tracking-widest text-violet-400 font-bold">
          My Assets
        </p>
        <h1 className="text-2xl sm:text-4xl md:text-5xl font-black">Visual Gallery</h1>
        <p className="max-w-lg mx-auto text-xs sm:text-sm text-white/60 font-light">
          Portrait, production interfaces, verified certificate scans, and hackathon milestones of Ezhilarasan M (Ezhil).
        </p>
      </div>

      <div className="flex flex-wrap justify-center border-b border-white/5 pb-1.5 sm:pb-2 gap-x-2 gap-y-1 sm:gap-4 px-0.5">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-2.5 sm:px-4 py-1.5 sm:py-2 border-b-2 text-[11px] sm:text-xs font-semibold whitespace-nowrap uppercase tracking-wider transition-all cursor-pointer shrink-0 ${
              activeCategory === cat
                ? "border-violet-500 text-white font-bold"
                : "border-transparent text-white/55 hover:text-white"
            }`}
          >
            {cat === "project" ? "Work Interface" : cat === "certificate" ? "Credentials" : cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No Gallery Items"
          description="Switch category tabs to browse project interfaces, credentials, and event highlights."
          actionLabel="Show All Media"
          onAction={() => setActiveCategory("All")}
        />
      ) : (
        <motion.div layout className="columns-2 md:columns-3 gap-3 sm:gap-6 space-y-3 sm:space-y-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.button
                key={item.id}
                type="button"
                layout
                initial={false}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.2 }}
                onClick={() => setSelectedImage(item.imageUrl)}
                aria-label={`View ${item.title}`}
                className="relative w-full text-left break-inside-avoid rounded-xl sm:rounded-2xl border border-white/10 bg-slate-950/40 overflow-hidden group cursor-pointer shadow-lg backdrop-blur-md p-0 block"
              >
                <MediaFrame
                  src={item.imageUrl}
                  alt={item.title}
                  containerClassName="w-full overflow-hidden rounded-xl sm:rounded-2xl"
                  className="w-full h-auto object-cover rounded-xl sm:rounded-2xl group-hover:scale-[1.02] transition-transform duration-300"
                  fallbackText={item.title}
                />
                <div className="hidden sm:flex absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex-col justify-between p-4 rounded-2xl">
                  <div className="flex justify-end">
                    <span className="p-1.5 rounded-full bg-slate-900 border border-white/10 text-white/70">
                      <Eye className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-semibold text-cyan-400 uppercase tracking-widest bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/40 w-fit inline-block">
                      {item.category}
                    </span>
                    <p className="text-xs font-bold text-white leading-tight line-clamp-1">
                      {item.title}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              className="relative max-w-4xl max-h-[85vh] overflow-hidden rounded-xl border border-white/15 shadow-2xl bg-slate-950"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label="Close gallery lightbox"
                onClick={() => setSelectedImage(null)}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-slate-950/85 border border-white/15 text-white hover:bg-slate-900 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous gallery item"
                    onClick={() =>
                      setSelectedImage(
                        filtered[(selectedIndex - 1 + filtered.length) % filtered.length]?.imageUrl ?? null
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-slate-950/85 border border-white/15 text-white hover:bg-slate-900 transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next gallery item"
                    onClick={() =>
                      setSelectedImage(
                        filtered[(selectedIndex + 1) % filtered.length]?.imageUrl ?? null
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 p-2 rounded-full bg-slate-950/85 border border-white/15 text-white hover:bg-slate-900 transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <span className="absolute bottom-3 left-1/2 -translate-x-1/2 z-10 px-2.5 py-1 rounded-full bg-slate-950/85 border border-white/15 text-[11px] font-mono text-white">
                    {selectedIndex + 1} / {filtered.length}
                  </span>
                </>
              )}
              <img
                src={selectedImage}
                alt={filtered[selectedIndex]?.title || "Enlarged gallery preview"}
                className="max-w-full max-h-[80vh] object-contain rounded-xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
