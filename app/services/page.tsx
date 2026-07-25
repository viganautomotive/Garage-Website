import Image from "next/image";
import Link from "next/link";
import { 
  Check, 
  Clock, 
  ShieldCheck, 
  ArrowRight, 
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
} from "lucide-react";
import { SERVICES } from "@/constants";
import { formatCurrency } from "@/lib/utils";

export const metadata = {
  title: "Master Services Catalogue & Pricing",
  description: "Explore complete OEM service offerings including engine repair, carbon ceramic brake service, 3D laser wheel alignment, synthetic oil changes, and 9H ceramic coating.",
};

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

export default function ServicesPage() {
  return (
    <div className="pt-28 pb-24 bg-slate-950 text-white min-h-screen">
      
      {/* Header */}
      <section className="py-16 text-center max-w-4xl mx-auto px-4 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs font-bold uppercase tracking-wider">
          <span>Official Service Catalogue</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
          MASTER AUTOMOTIVE <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-cyan-200">SERVICES</span>
        </h1>
        <p className="text-slate-300 text-base max-w-2xl mx-auto">
          Every service is performed strictly using factory OEM replacement hardware, approved fluids, and specialized diagnostic suites.
        </p>
      </section>

      {/* Services List */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {SERVICES.map((service, idx) => {
          const IconComponent = ICON_MAP[service.iconName] || Cpu;
          const isEven = idx % 2 === 0;

          return (
            <div
              key={service.id}
              id={service.id}
              className={`glass-panel rounded-3xl border border-white/15 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center scroll-mt-28 shadow-2xl ${
                !isEven ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image side */}
              <div className={`lg:col-span-5 relative h-72 sm:h-96 rounded-2xl overflow-hidden ${!isEven ? "lg:order-2" : ""}`}>
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
                <div className="absolute top-4 left-4 w-12 h-12 rounded-2xl bg-sky-500 text-slate-950 flex items-center justify-center font-black shadow-lg">
                  <IconComponent className="w-6 h-6" />
                </div>
              </div>

              {/* Text info side */}
              <div className={`lg:col-span-7 space-y-6 ${!isEven ? "lg:order-1" : ""}`}>
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 rounded-full bg-slate-900 text-xs font-mono font-bold text-sky-400 border border-white/10 uppercase">
                      {service.category}
                    </span>
                    <span className="text-xs font-semibold text-amber-400 flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {service.estimatedTime}
                    </span>
                  </div>

                  <h2 className="text-2xl sm:text-3xl font-black text-white">{service.title}</h2>
                  <p className="text-sm text-slate-300 mt-2 leading-relaxed">{service.fullDescription}</p>
                </div>

                {/* Features & Benefits */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-sky-400 uppercase tracking-wider">Service Scope</h4>
                    {service.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center gap-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">Driver Benefits</h4>
                    {service.benefits.map((ben, bIdx) => (
                      <div key={bIdx} className="flex items-center gap-2 text-xs text-slate-300">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                        <span>{ben}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Process Steps */}
                <div className="pt-4 border-t border-white/10">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Service Process Workflow</h4>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {service.processSteps.map((step) => (
                      <div key={step.step} className="p-2.5 rounded-xl bg-slate-900/80 border border-white/10 text-xs">
                        <span className="font-mono font-bold text-sky-400 text-[10px]">STEP 0{step.step}</span>
                        <h5 className="font-bold text-white text-xs truncate mt-0.5">{step.title}</h5>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Pricing & CTA */}
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
                  <div>
                    <span className="text-xs text-slate-400 uppercase font-semibold block">Starting Rate</span>
                    <span className="text-2xl font-black text-white font-mono">{formatCurrency(service.priceStart)}</span>
                  </div>

                  <Link
                    href={`/booking?service=${service.id}`}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-sm shadow-lg shadow-sky-500/20 transition-all hover:scale-105"
                  >
                    <span>Reserve Service Slot</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
