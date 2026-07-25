"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Wrench, 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Send, 
  ShieldCheck, 
  CheckCircle2, 
  Award,
  Instagram,
  Facebook,
  Youtube,
  Twitter
} from "lucide-react";
import { SITE_CONFIG, SERVICES } from "@/constants";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail("");
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="relative bg-slate-950 text-slate-300 pt-20 pb-10 border-t border-white/10 overflow-hidden">
      {/* Background radial glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-t from-sky-500/10 via-sky-600/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-16 border-b border-white/10">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-white shadow-lg shadow-sky-500/20">
                <Wrench className="w-5.5 h-5.5" />
              </div>
              <div>
                <span className="text-2xl font-black tracking-wider text-white flex items-center gap-1.5">
                  ViGan<span className="text-sky-400"> Automotive</span>
                </span>
                <span className="text-[10px] uppercase font-semibold text-slate-400 tracking-widest block -mt-1">
                  Precision Performance
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-400 leading-relaxed max-w-md">
              {SITE_CONFIG.description} Certified master engineering, factory telemetry diagnostic suites, and white-glove customer concierge.
            </p>

            {/* Warranty Badge */}
            <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900/80 border border-white/10 max-w-sm">
              <ShieldCheck className="w-8 h-8 text-sky-400 flex-shrink-0" />
              <div>
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">3-Year / 36k Mile Warranty</h4>
                <p className="text-[11px] text-slate-400">Nationwide parts & labor guarantee on all repairs.</p>
              </div>
            </div>

            {/* Newsletter */}
            <div className="space-y-3">
              <h4 className="text-sm font-semibold text-white">Subscribe to VIP Maintenance Tips & Offers</h4>
              <form onSubmit={handleSubscribe} className="flex items-center gap-2 max-w-md">
                <div className="relative flex-1">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    required
                    className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-sky-400 transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm flex items-center gap-1.5 transition-colors"
                >
                  <span>Join</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
              {subscribed && (
                <p className="text-xs text-emerald-400 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Subscribed successfully! Welcome to the VIP list.
                </p>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Navigation</h3>
            <ul className="space-y-2.5 text-sm">
              {["Services", "About", "Gallery", "Booking", "Testimonials", "Blog", "Contact"].map((item) => (
                <li key={item}>
                  <Link
                    href={`/${item.toLowerCase()}`}
                    className="hover:text-sky-400 transition-colors flex items-center gap-2 text-slate-400"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-sky-500/50" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Col */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Master Services</h3>
            <ul className="space-y-2.5 text-sm">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="hover:text-sky-400 transition-colors text-slate-400 block truncate max-w-[180px]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Workshop Location</h3>
            
            <div className="space-y-3 text-sm text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-sky-400 mt-0.5 flex-shrink-0" />
                <span>{SITE_CONFIG.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <span>{SITE_CONFIG.phone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-sky-400 flex-shrink-0" />
                <span>{SITE_CONFIG.email}</span>
              </div>
              <div className="flex items-start gap-2.5 pt-2 border-t border-white/10">
                <Clock className="w-4 h-4 text-amber-400 mt-0.5 flex-shrink-0" />
                <div className="text-xs space-y-1">
                  <p className="font-semibold text-slate-200">Mon - Fri: {SITE_CONFIG.hours.weekdays}</p>
                  <p>Sat: {SITE_CONFIG.hours.saturday}</p>
                  <p className="text-rose-400 font-medium">Sun: {SITE_CONFIG.hours.sunday}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} ViGan Automotive Inc. All rights reserved. Precision Automotive Engineering.</p>
          
          {/* Social icons */}
          <div className="flex items-center gap-4 text-slate-400">
            <a href={SITE_CONFIG.social.instagram} target="_blank" rel="noreferrer" className="hover:text-sky-400 transition-colors">
              <Instagram className="w-4 h-4" />
            </a>
            <a href={SITE_CONFIG.social.facebook} target="_blank" rel="noreferrer" className="hover:text-sky-400 transition-colors">
              <Facebook className="w-4 h-4" />
            </a>
            <a href={SITE_CONFIG.social.youtube} target="_blank" rel="noreferrer" className="hover:text-sky-400 transition-colors">
              <Youtube className="w-4 h-4" />
            </a>
            <a href={SITE_CONFIG.social.twitter} target="_blank" rel="noreferrer" className="hover:text-sky-400 transition-colors">
              <Twitter className="w-4 h-4" />
            </a>
          </div>

          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-slate-300">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-slate-300">Terms of Service</Link>
            <Link href="/sitemap" className="hover:text-slate-300">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
