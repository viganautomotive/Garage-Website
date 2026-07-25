"use client";

import { BRANDS } from "@/constants";
import Image from "next/image";

export default function BrandsSlider() {
  const doubleBrands = [...BRANDS, ...BRANDS];

  return (
    <section className="py-12 bg-slate-950 border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-6 text-center">
        <p className="text-xs uppercase font-bold text-slate-400 tracking-widest">
          FACILITY EQUIPPED & CERTIFIED FOR LEADING LUXURY MARQUES
        </p>
      </div>

      <div className="relative w-full overflow-hidden flex">
        {/* Left/Right Vignette gradients */}
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-slate-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-slate-950 to-transparent z-10 pointer-events-none" />

        <div className="flex animate-marquee whitespace-nowrap gap-12 items-center">
          {doubleBrands.map((brand, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-3 px-6 py-3 rounded-2xl bg-slate-900/60 border border-white/10 hover:border-sky-400/50 transition-colors flex-shrink-0"
            >
              <div className="relative w-8 h-8 rounded-full overflow-hidden">
                <Image
                  src={brand.logo}
                  alt={brand.name}
                  fill
                  className="object-cover"
                />
              </div>
              <span className="text-sm font-black text-slate-200 tracking-wider">
                {brand.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
