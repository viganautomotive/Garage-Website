"use client";

import { useState, useRef, useCallback } from "react";
import Image from "next/image";
import { Sparkles, MoveHorizontal } from "lucide-react";
import { GALLERY_ITEMS } from "@/constants";

export default function BeforeAfterSlider() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [activeItemIndex, setActiveItemIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeItem = GALLERY_ITEMS[activeItemIndex];

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging) return;
    handleMove(e.touches[0].clientX);
  }, [isDragging, handleMove]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  }, [isDragging, handleMove]);

  return (
    <section className="py-24 bg-slate-950 text-white relative overflow-hidden border-t border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Transformation Slider</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            SEE THE <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-cyan-200">BEFORE & AFTER</span> DIFFERENCE
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            Drag the handle side-by-side to inspect how our 2-stage rotary paint correction and 9H Gtechniq ceramic coating restore optical clarity and deep mirror gloss.
          </p>

          {/* Item Switcher Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
            {GALLERY_ITEMS.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveItemIndex(idx);
                  setSliderPosition(50);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                  activeItemIndex === idx
                    ? "bg-sky-500 text-slate-950 shadow-lg shadow-sky-500/25 scale-105"
                    : "bg-slate-900 text-slate-300 hover:bg-slate-800 border border-white/10"
                }`}
              >
                {item.vehicle} — {item.category}
              </button>
            ))}
          </div>
        </div>

        {/* Draggable Slider Container */}
        <div className="max-w-5xl mx-auto">
          <div
            ref={containerRef}
            onMouseDown={() => setIsDragging(true)}
            onMouseUp={() => setIsDragging(false)}
            onMouseLeave={() => setIsDragging(false)}
            onMouseMove={handleMouseMove}
            onTouchStart={() => setIsDragging(true)}
            onTouchEnd={() => setIsDragging(false)}
            onTouchMove={handleTouchMove}
            className="relative h-[400px] sm:h-[520px] rounded-3xl overflow-hidden select-none cursor-ew-resize glass-panel border border-white/15 shadow-2xl"
          >
            {/* After Image (Background Full View) */}
            <div className="absolute inset-0 w-full h-full">
              <Image
                src={activeItem.afterImage}
                alt={`${activeItem.title} After`}
                fill
                className="object-cover object-center"
              />
              <span className="absolute top-6 right-6 z-10 px-4 py-1.5 rounded-full bg-emerald-500/90 text-slate-950 font-black text-xs uppercase tracking-wider backdrop-blur-md shadow-lg">
                AFTER: 9H Ceramic Polish
              </span>
            </div>

            {/* Before Image (Clipped Overlay View) */}
            <div
              className="absolute inset-0 h-full overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <div className="relative w-full h-full min-w-[320px] sm:min-w-[800px] md:min-w-[1000px]">
                <Image
                  src={activeItem.beforeImage}
                  alt={`${activeItem.title} Before`}
                  fill
                  className="object-cover object-center filter grayscale-[30%] contrast-125"
                />
              </div>
              <span className="absolute top-6 left-6 z-10 px-4 py-1.5 rounded-full bg-rose-500/90 text-white font-black text-xs uppercase tracking-wider backdrop-blur-md shadow-lg">
                BEFORE: Damaged Finish
              </span>
            </div>

            {/* Slider Divider Line */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_15px_rgba(255,255,255,0.8)] z-20"
              style={{ left: `${sliderPosition}%` }}
            >
              {/* Handle Knob */}
              <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-r from-sky-400 to-cyan-300 text-slate-950 flex items-center justify-center shadow-xl shadow-black/50 border-2 border-white cursor-ew-resize group hover:scale-110 transition-transform">
                <MoveHorizontal className="w-6 h-6 animate-pulse" />
              </div>
            </div>
          </div>

          {/* Description Caption */}
          <div className="mt-6 text-center text-sm text-slate-300 bg-slate-900/60 p-4 rounded-2xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-left">
              <h4 className="font-bold text-white text-base">{activeItem.title}</h4>
              <p className="text-slate-400 text-xs mt-0.5">{activeItem.description}</p>
            </div>
            <span className="px-3.5 py-1.5 rounded-xl bg-sky-500/20 text-sky-400 text-xs font-mono font-bold border border-sky-500/30 flex-shrink-0">
              Verified Studio Result
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
