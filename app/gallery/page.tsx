"use client";

import { useState } from "react";
import Image from "next/image";
import { Sparkles, Maximize2, X, ChevronRight } from "lucide-react";
import { GALLERY_ITEMS } from "@/constants";
import { GalleryItem } from "@/types";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

  const categories = ["All", "Detailing", "Engine Repair", "Restoration", "Paint & Body"];

  const filteredItems = activeCategory === "All"
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <div className="pt-28 pb-24 bg-slate-950 text-white min-h-screen">
      
      {/* Header */}
      <section className="py-12 text-center max-w-4xl mx-auto px-4 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs font-bold uppercase tracking-wider">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Concours Studio Portfolio</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
          WORKSHOW & RESTORATION <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-cyan-200">GALLERY</span>
        </h1>
        <p className="text-slate-300 text-base max-w-2xl mx-auto">
          Inspect our studio projects featuring ceramic paint restoration, engine telemetry rebuilds, and carbon brake retrofits.
        </p>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-6">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all ${
                activeCategory === cat
                  ? "bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/25 scale-105"
                  : "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry / Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative rounded-3xl overflow-hidden glass-panel border border-white/15 cursor-pointer shadow-2xl space-y-3 p-4 hover:border-sky-400/50 transition-all duration-300"
            >
              <div className="relative h-80 w-full rounded-2xl overflow-hidden">
                <Image
                  src={item.afterImage}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80" />
                
                <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-slate-900/90 text-xs font-bold text-sky-400 border border-white/10 uppercase tracking-wider backdrop-blur-md">
                  {item.category}
                </span>

                <div className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-900/80 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>

                <div className="absolute bottom-4 left-4 right-4 text-left">
                  <span className="text-xs text-sky-400 font-mono font-bold block">{item.vehicle}</span>
                  <h3 className="text-xl font-bold text-white mt-0.5">{item.title}</h3>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full glass-panel rounded-3xl p-6 border border-white/20 space-y-4">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative h-[400px] w-full rounded-2xl overflow-hidden">
              <Image
                src={selectedImage.afterImage}
                alt={selectedImage.title}
                fill
                className="object-cover"
              />
            </div>

            <div>
              <span className="text-xs font-mono font-bold text-sky-400 uppercase">{selectedImage.vehicle} • {selectedImage.category}</span>
              <h3 className="text-2xl font-black text-white mt-1">{selectedImage.title}</h3>
              <p className="text-sm text-slate-300 mt-2">{selectedImage.description}</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
