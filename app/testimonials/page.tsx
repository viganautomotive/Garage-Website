import Image from "next/image";
import { Star, ShieldCheck, Quote, CheckCircle2 } from "lucide-react";
import { TESTIMONIALS } from "@/constants";

export const metadata = {
  title: "Verified Customer Testimonials & Reviews",
  description: "Read 5-star reviews from Porsche collectors, AMG enthusiasts, and luxury vehicle owners serviced by ViGan Automotive.",
};

export default function TestimonialsPage() {
  return (
    <div className="pt-28 pb-24 bg-slate-950 text-white min-h-screen">
      
      {/* Header */}
      <section className="py-12 text-center max-w-4xl mx-auto px-4 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs font-bold uppercase tracking-wider">
          <Quote className="w-3.5 h-3.5" />
          <span>Client Reputation & Reviews</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
          VERIFIED DRIVER <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-cyan-200">REVIEWS</span>
        </h1>
        <p className="text-slate-300 text-base max-w-2xl mx-auto">
          Over 18,500+ luxury automobiles serviced with a 99.9% client satisfaction score.
        </p>

        {/* Rating Score Card */}
        <div className="inline-flex items-center gap-6 p-4 rounded-2xl glass-panel border border-white/10 mt-4">
          <div className="text-center">
            <span className="text-4xl font-black text-white font-mono">4.98</span>
            <div className="flex items-center gap-0.5 justify-center mt-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
              ))}
            </div>
          </div>
          <div className="h-10 w-px bg-white/10" />
          <div className="text-left text-xs text-slate-300">
            <p className="font-bold text-white">1,420+ Google & Verified Audits</p>
            <p className="text-slate-400">100% Genuine Owner Feedback</p>
          </div>
        </div>
      </section>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              className="glass-panel p-8 rounded-3xl border border-white/15 space-y-6 shadow-2xl flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Verified
                  </span>
                </div>

                <p className="text-lg font-medium text-slate-100 italic leading-relaxed">
                  "{t.comment}"
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center gap-4">
                <div className="relative w-12 h-12 rounded-full overflow-hidden border border-sky-400 flex-shrink-0">
                  <Image
                    src={t.avatar}
                    alt={t.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-white text-base">{t.name}</h3>
                  <p className="text-xs text-sky-400 font-semibold">{t.vehicle}</p>
                  <p className="text-[11px] text-slate-400">{t.role} • {t.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
