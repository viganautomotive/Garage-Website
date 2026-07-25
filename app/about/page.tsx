import Image from "next/image";
import Link from "next/link";
import { Award, ShieldCheck, Cpu, CheckCircle2, Clock, Calendar, ArrowRight } from "lucide-react";
import { TIMELINE, TEAM_MEMBERS } from "@/constants";

export const metadata = {
  title: "About Our Heritage & Engineering Team",
  description: "Learn about ViGan Automotive founding in motorsport racing, master technicians, workshop facility, and OEM certifications.",
};

export default function AboutPage() {
  return (
    <div className="pt-28 pb-20 bg-slate-950 text-white min-h-screen">
      
      {/* 1. Header Banner */}
      <section className="relative py-20 overflow-hidden border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs font-bold uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Motorsport Heritage Since 2010</span>
          </div>
          <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
            CRAFTING THE FUTURE OF <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 via-cyan-200 to-blue-500">
              AUTOMOTIVE SERVICE
            </span>
          </h1>
          <p className="text-slate-300 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            Founded by former GT racing engineers, ViGan Automotive was built to offer exotic supercar drivers the exact micro-precision, diagnostic rigor, and white-glove respect their vehicles demand.
          </p>
        </div>
      </section>

      {/* 2. Story, Mission & Vision */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-white">THE VIGAN PHILOSOPHY</h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              In modern luxury automobiles, mechanical hardware and software telemetry are inseparable. A simple oil change or brake upgrade requires precise electronic reset procedures and factory torque standards.
            </p>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              We reject the volume-driven shortcuts of standard auto shops. Every vehicle in our workshop receives white-glove cleanroom care, genuine OEM components, and direct oversight by certified master technicians.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              <div className="p-5 rounded-2xl glass-panel border border-white/10">
                <h3 className="font-bold text-sky-400 text-base mb-1">Our Mission</h3>
                <p className="text-xs text-slate-300 leading-normal">
                  Deliver main-dealer diagnostic accuracy combined with motorsport-level performance passion.
                </p>
              </div>
              <div className="p-5 rounded-2xl glass-panel border border-white/10">
                <h3 className="font-bold text-sky-400 text-base mb-1">Our Guarantee</h3>
                <p className="text-xs text-slate-300 leading-normal">
                  3-Year / 36,000-Mile nationwide warranty on every part and labor operation.
                </p>
              </div>
            </div>
          </div>

          <div className="relative h-[420px] rounded-3xl overflow-hidden glass-panel border border-white/15 shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1200&q=80"
              alt="ViGan Automotive Workshop Cleanroom"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* 3. Interactive Timeline */}
      <section className="py-20 bg-slate-900/60 border-t border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-black text-white">OUR HERITAGE TIMELINE</h2>
            <p className="text-sm text-slate-400 mt-2">From track racing support to California's premier luxury service hub.</p>
          </div>

          <div className="relative border-l-2 border-sky-500/30 ml-4 md:ml-32 space-y-12">
            {TIMELINE.map((item, idx) => (
              <div key={idx} className="relative pl-8 md:pl-12">
                <span className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-sky-400 ring-4 ring-slate-950" />
                <span className="text-xs font-mono font-black text-sky-400 px-3 py-1 rounded-md bg-sky-500/10 border border-sky-400/30">
                  {item.year}
                </span>
                <h3 className="text-xl font-bold text-white mt-2">{item.title}</h3>
                <p className="text-sm text-slate-300 mt-1 max-w-xl leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Engineering Team Members */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <h2 className="text-3xl sm:text-4xl font-black text-white">MASTER TECHNICIANS & DIRECTORS</h2>
          <p className="text-slate-400 text-sm">Factory-certified specialists with over 50+ combined years of motorsport engineering.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TEAM_MEMBERS.map((member) => (
            <div key={member.id} className="glass-panel rounded-3xl border border-white/10 overflow-hidden space-y-4 p-6">
              <div className="relative h-64 w-full rounded-2xl overflow-hidden">
                <Image
                  src={member.image}
                  alt={member.name}
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-sky-400">{member.experience}</span>
                <h3 className="text-xl font-bold text-white mt-1">{member.name}</h3>
                <p className="text-xs font-semibold text-slate-400">{member.role}</p>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">{member.bio}</p>
              </div>

              <div className="pt-3 border-t border-white/10 space-y-1.5">
                <span className="text-[10px] uppercase font-bold text-slate-400">Certifications:</span>
                {member.certifications.map((cert, cIdx) => (
                  <div key={cIdx} className="flex items-center gap-1.5 text-xs text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <div className="text-center pt-10">
        <Link
          href="/booking"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-sm shadow-xl shadow-sky-500/20"
        >
          <span>Schedule Service With Our Engineers</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

    </div>
  );
}
