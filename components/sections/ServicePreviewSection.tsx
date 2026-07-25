"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { 
  Cpu, 
  Disc, 
  Droplet, 
  Compass, 
  Activity, 
  Sparkles, 
  Wind, 
  ShieldAlert, 
  Zap, 
  CircleDot, 
  Brush, 
  Waves,
  Clock, 
  Check, 
  ChevronRight, 
  ArrowUpRight 
} from "lucide-react";
import { SERVICES } from "@/constants";
import { formatCurrency } from "@/lib/utils";

const ICON_MAP: Record<string, any> = {
  Cpu,
  Disc,
  Droplet,
  Compass,
  Activity,
  Sparkles,
  Wind,
  ShieldAlert,
  Zap,
  CircleDot,
  Brush,
  Waves
};

export default function ServicePreviewSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { key: "all", label: "All Master Services" },
    { key: "maintenance", label: "Routine Maintenance" },
    { key: "repair", label: "Engine & Diagnostics" },
    { key: "detailing", label: "Ceramic & Detailing" },
  ];

  const filteredServices = activeCategory === "all"
    ? SERVICES
    : SERVICES.filter((s) => s.category === activeCategory);

  return (
    <section className="py-24 bg-slate-950 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs font-bold uppercase tracking-wider mb-3">
              <span>Engineering Excellence</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight">
              MASTER AUTOMOTIVE <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-cyan-200">SERVICES</span>
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 bg-slate-900/80 p-1.5 rounded-2xl border border-white/10">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  activeCategory === cat.key
                    ? "bg-sky-500 text-slate-950 shadow-md shadow-sky-500/20"
                    : "text-slate-400 hover:text-white hover:bg-white/5"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service, idx) => {
            const IconComponent = ICON_MAP[service.iconName] || Cpu;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group relative rounded-3xl overflow-hidden glass-panel border border-white/10 hover:border-sky-400/50 transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:shadow-sky-500/10"
              >
                {/* Image Header */}
                <div className="relative h-56 w-full overflow-hidden">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
                  
                  {/* Category Pill */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-xs font-semibold text-slate-200 border border-white/10 uppercase tracking-wider">
                      {service.category}
                    </span>
                    {service.popular && (
                      <span className="px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-extrabold text-xs uppercase tracking-wider shadow-lg">
                        Popular
                      </span>
                    )}
                  </div>

                  {/* Icon floating badge */}
                  <div className="absolute bottom-4 left-4 w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-slate-950 flex items-center justify-center shadow-lg shadow-sky-500/30 font-black">
                    <IconComponent className="w-6 h-6 text-slate-950" />
                  </div>

                  {/* Price Tag */}
                  <div className="absolute bottom-4 right-4 text-right">
                    <span className="text-[10px] text-slate-400 uppercase font-semibold block">Starting At</span>
                    <span className="text-xl font-black text-white font-mono">
                      {formatCurrency(service.priceStart)}
                    </span>
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-white group-hover:text-sky-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {service.shortDescription}
                    </p>
                  </div>

                  {/* Key Features List */}
                  <ul className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-white/10">
                    {service.features.slice(0, 3).map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2">
                        <Check className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
                        <span className="truncate">{feat}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Card Footer CTA */}
                  <div className="pt-4 flex items-center justify-between text-xs font-semibold">
                    <span className="flex items-center gap-1.5 text-slate-400">
                      <Clock className="w-3.5 h-3.5 text-amber-400" />
                      {service.estimatedTime}
                    </span>

                    <Link
                      href={`/booking?service=${service.id}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-500/10 hover:bg-sky-500 text-sky-400 hover:text-slate-950 font-bold border border-sky-500/30 transition-all duration-300"
                    >
                      <span>Book Service</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* View All Button */}
        <div className="mt-16 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-extrabold text-sm border border-white/15 shadow-xl hover:border-sky-400/50 transition-all"
          >
            <span>Explore Complete 12-Service Catalogue</span>
            <ChevronRight className="w-4 h-4 text-sky-400" />
          </Link>
        </div>

      </div>
    </section>
  );
}
