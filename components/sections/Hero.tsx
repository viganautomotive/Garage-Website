"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight,
  Calendar,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { STATS, SITE_CONFIG } from "@/constants";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-navy-950">
      {/* Deep background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=2000&q=85"
          alt="Luxury Workshop"
          fill
          priority
          className="object-cover object-center opacity-20 scale-105"
        />
        {/* Deep dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#02040C] via-[#02040C]/85 to-[#02040C]/60" />
        {/* Radial cyan top glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(0,212,255,0.18),transparent)]" />
        {/* Carbon grid */}
        <div className="absolute inset-0 carbon-grid opacity-60" />
      </div>

      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 left-1/5 w-[500px] h-[500px] bg-[#00D4FF]/10 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/4 right-1/5 w-[400px] h-[400px] bg-[#00FFEA]/8 rounded-full blur-[120px] pointer-events-none animate-pulse-glow" style={{ animationDelay: '1.5s' }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center lg:text-left">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left Column: Hero Copy */}
          <div className="lg:col-span-7 space-y-8">

            {/* Top Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#00D4FF]/30 bg-[#00D4FF]/8 text-[#00D4FF] text-xs font-bold uppercase tracking-wider backdrop-blur-md shadow-cyan-sm"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#00D4FF]" style={{ filter: 'drop-shadow(0 0 6px #00D4FF)' }} />
              <span>OEM Factory Diagnostics & Motorsport Telemetry</span>
            </motion.div>

            {/* Massive Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-6xl xl:text-7xl font-black text-white tracking-tight leading-[1.06]"
            >
              PRECISION AUTOMOTIVE{" "}
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(135deg, #00D4FF 0%, #00FFEA 50%, #4DD8FF 100%)' }}
              >
                EXCELLENCE & TIMING.
              </span>
            </motion.h1>

            {/* Sub-description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed"
            >
              The premier certified maintenance, performance tuning, and detailing sanctuary for Porsche, Mercedes-AMG, BMW M, and exotic supercars.
              Backed by our{" "}
              <span className="text-white font-semibold underline decoration-[#00D4FF] underline-offset-4">
                3-Year / 36,000-Mile Guarantee
              </span>.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 pt-2"
            >
              <Link
                href="/booking"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-extrabold text-base text-[#000D1F] transition-all duration-300 hover:scale-[1.03] active:scale-95 shadow-cyan"
                style={{ background: 'linear-gradient(135deg, #00D4FF 0%, #00FFEA 60%, #4DD8FF 100%)' }}
              >
                <Calendar className="w-5 h-5" />
                <span>Schedule Online Inspection</span>
                <ChevronRight className="w-5 h-5" />
              </Link>

              <Link
                href="/services"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-white font-bold text-base border border-[#00D4FF]/20 bg-[#00D4FF]/5 backdrop-blur-md transition-all duration-300 hover:bg-[#00D4FF]/10 hover:border-[#00D4FF]/40 hover:scale-[1.02] active:scale-95"
              >
                <span>Explore Services</span>
              </Link>
            </motion.div>

            {/* Trust Tags */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-6 border-t border-[#00D4FF]/10 flex flex-wrap items-center gap-y-3 gap-x-6 text-xs text-slate-400 font-medium justify-center lg:justify-start"
            >
              {[
                "Zero Factory Warranty Void",
                "Complimentary Luxury Loaners",
                "Live HD Video Telemetry Reports",
              ].map((tag) => (
                <div key={tag} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>{tag}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Floating Telemetry Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div
              className="relative rounded-3xl overflow-hidden p-2 shadow-2xl"
              style={{ background: 'rgba(8,18,40,0.75)', border: '1px solid rgba(0,212,255,0.2)', backdropFilter: 'blur(20px)' }}
            >
              <div className="relative h-[380px] sm:h-[440px] w-full rounded-2xl overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80"
                  alt="Porsche GT3 RS Engine Calibration"
                  fill
                  className="object-cover object-center transform hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#02040C] via-transparent to-transparent" />

                {/* Floating Telemetry Badge 1 */}
                <div
                  className="absolute top-4 left-4 px-3.5 py-2 rounded-xl text-xs text-white font-semibold flex items-center gap-2.5 shadow-lg"
                  style={{ background: 'rgba(8,18,40,0.85)', border: '1px solid rgba(0,212,255,0.2)', backdropFilter: 'blur(12px)' }}
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <span>ECU Telemetry: Live 100% OK</span>
                </div>

                {/* Floating Telemetry Badge 2 */}
                <div
                  className="absolute bottom-4 left-4 right-4 p-4 rounded-xl flex items-center justify-between"
                  style={{ background: 'rgba(8,18,40,0.85)', border: '1px solid rgba(0,212,255,0.2)', backdropFilter: 'blur(12px)' }}
                >
                  <div>
                    <h4 className="text-sm font-bold text-white">Hunter 3D Alignment</h4>
                    <p className="text-[11px] text-slate-300">HawkEye Laser Precision</p>
                  </div>
                  <span
                    className="px-3 py-1 rounded-full font-mono font-bold text-xs"
                    style={{ background: 'rgba(0,212,255,0.15)', color: '#00D4FF', border: '1px solid rgba(0,212,255,0.3)' }}
                  >
                    ±0.01° Calibrated
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Stats Grid Bar */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 p-6 rounded-2xl"
          style={{ background: 'rgba(8,18,40,0.75)', border: '1px solid rgba(0,212,255,0.12)', backdropFilter: 'blur(20px)' }}
        >
          {STATS.map((stat, idx) => (
            <div key={idx} className="text-center p-3 border-r last:border-r-0 border-[#00D4FF]/10">
              <div
                className="text-2xl sm:text-4xl font-black tracking-tight bg-clip-text text-transparent"
                style={{ backgroundImage: 'linear-gradient(135deg, #00D4FF 0%, #00FFEA 100%)' }}
              >
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-slate-400 font-medium mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
