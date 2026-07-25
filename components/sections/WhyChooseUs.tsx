"use client";

import { ShieldCheck, Cpu, Car, Video, Award, Clock } from "lucide-react";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  const FEATURES = [
    {
      icon: Cpu,
      title: "Factory OEM Telemetry",
      desc: "Equipped with official PIWIS III (Porsche), XENTRY (Mercedes), and ISTA+ (BMW) diagnostic computers for 100% factory accuracy.",
    },
    {
      icon: ShieldCheck,
      title: "3-Year / 36k Mile Guarantee",
      desc: "Every repair is backed by our comprehensive nationwide parts and labor warranty, protecting your investment.",
    },
    {
      icon: Video,
      title: "HD Video Telemetry Reports",
      desc: "Receive a live video walkaround of your vehicle sent to your phone with transparent brake and tire micrometer readings.",
    },
    {
      icon: Car,
      title: "Complimentary Luxury Loaners",
      desc: "Drive a current-model Porsche Macan or Mercedes-AMG loaner vehicle while your automobile undergoes service.",
    },
  ];

  return (
    <section className="py-24 bg-slate-950 text-white relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>The ViGan Standard</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            WHY EXOTIC OWNERS TRUST <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-cyan-200">ViGan Automotive</span>
          </h2>
          <p className="text-slate-400 text-base leading-relaxed">
            We bridge the gap between impersonal main dealerships and high-performance racing workshops.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((feat, idx) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="glass-panel p-8 rounded-3xl border border-white/10 hover:border-sky-400/50 transition-all duration-300 group hover:shadow-2xl hover:shadow-sky-500/10"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 text-slate-950 flex items-center justify-center mb-6 shadow-lg shadow-sky-500/20 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7 text-slate-950" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-sky-400 transition-colors">
                  {feat.title}
                </h3>
                <p className="text-sm text-slate-400 leading-relaxed">
                  {feat.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
