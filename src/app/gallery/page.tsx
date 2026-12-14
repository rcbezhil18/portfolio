"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Eye } from "lucide-react";
import { getGallery, GalleryItem } from "@/lib/supabase";

const categories = ["All", "project", "certificate", "achievement"];

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGallery = async () => {
      const data = await getGallery();
      setItems(data);
      setLoading(false);
    };
    fetchGallery();
  }, []);

  const filtered = items.filter(
    (item) => activeCategory === "All" || item.category === activeCategory
  );

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 space-y-12 select-none">
      {/* Header */}
      <div className="text-center space-y-3">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xs uppercase tracking-widest text-violet-400 font-bold"
        >
          My Assets
        </motion.h2>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-black"
        >
          Visual Gallery
        </motion.h1>
        <p className="max-w-md mx-auto text-sm text-white/50 font-light">
          A showcase of interface snapshots, certificate credentials, and hackathon milestones.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-center border-b border-white/5 pb-2 overflow-x-auto no-scrollbar gap-4">
        {categories.map((cat, idx) => (
          <button
            key={idx}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-2 border-b-2 text-xs font-semibold whitespace-nowrap uppercase tracking-wider transition-all cursor-pointer ${
              activeCategory === cat
                ? "border-violet-500 text-white font-bold"
                : "border-transparent text-white/55 hover:text-white"
            }`}
          >
            {cat === "project" ? "Work Interface" : cat === "certificate" ? "Credentials" : cat}
          </button>
        ))}
      </div>

      {/* Masonry Grid */}
      {loading ? (
        <div className="py-24 text-center text-white/40 text-sm">
          Loading photos...
        </div>
      ) : (
        <motion.div layout className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
          <AnimatePresence mode="popLayout">
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setSelectedImage(item.imageUrl)}
                className="relative break-inside-avoid rounded-2xl border border-white/10 bg-slate-950/40 overflow-hidden group cursor-pointer shadow-lg backdrop-blur-md"
              >
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  className="w-full h-auto object-cover rounded-2xl group-hover:scale-[1.02] transition-transform duration-300"
                />
                {/* Hover overlay details */}
                <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-4 rounded-2xl">
                  <div className="flex justify-end">
                    <span className="p-1.5 rounded-full bg-slate-900 border border-white/10 text-white/70">
                      <Eye className="w-4 h-4" />
                    </span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-semibold text-cyan-400 uppercase tracking-widest bg-cyan-950/60 px-2 py-0.5 rounded border border-cyan-800/40 w-fit">
                      {item.category}
                    </span>
                    <p className="text-xs font-bold text-white leading-tight line-clamp-1">{item.title}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Lightbox Popups */}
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
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-slate-950/80 border border-white/10 text-white/60 hover:text-white hover:bg-slate-900 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <img
                src={selectedImage}
                alt="Enlarged gallery preview"
                className="max-w-full max-h-[80vh] object-contain rounded-xl"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
