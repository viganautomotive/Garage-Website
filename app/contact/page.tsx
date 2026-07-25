import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  MessageCircle, 
  Send, 
  ShieldCheck, 
  CheckCircle2 
} from "lucide-react";
import { SITE_CONFIG } from "@/constants";

export const metadata = {
  title: "Contact Concierge & Workshop Location",
  description: "Get in touch with ViGan Automotive. Workshop address, phone, direct WhatsApp concierge, and operating hours.",
};

export default function ContactPage() {
  return (
    <div className="pt-28 pb-24 bg-slate-950 text-white min-h-screen">
      
      {/* Header */}
      <section className="py-12 text-center max-w-4xl mx-auto px-4 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs font-bold uppercase tracking-wider">
          <MapPin className="w-3.5 h-3.5" />
          <span>Workshop Location & Contact</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
          GET IN TOUCH WITH <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-cyan-200">OUR CONCIERGE</span>
        </h1>
        <p className="text-slate-300 text-base max-w-2xl mx-auto">
          Visit our 25,000 sq. ft. cleanroom facility or speak directly with our technical director.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Contact Details Card */}
            <div className="glass-panel p-8 rounded-3xl border border-white/15 space-y-6 shadow-2xl">
              <h2 className="text-2xl font-black text-white">WORKSHOP DIRECTORY</h2>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-900 border border-white/10">
                  <MapPin className="w-6 h-6 text-sky-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-white">Facility Address</h3>
                    <p className="text-xs text-slate-300 mt-0.5">{SITE_CONFIG.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-900 border border-white/10">
                  <Phone className="w-6 h-6 text-sky-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-white">Service Hotline</h3>
                    <p className="text-xs text-slate-300 mt-0.5">{SITE_CONFIG.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 rounded-2xl bg-slate-900 border border-white/10">
                  <Mail className="w-6 h-6 text-sky-400 mt-1 flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-white">Technical Support Email</h3>
                    <p className="text-xs text-slate-300 mt-0.5">{SITE_CONFIG.email}</p>
                  </div>
                </div>
              </div>

              {/* Operating Hours Widget */}
              <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-sky-950/40 border border-sky-500/20 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-sm flex items-center gap-2">
                    <Clock className="w-4 h-4 text-amber-400" />
                    Operating Hours
                  </h3>
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold">
                    OPEN NOW
                  </span>
                </div>
                <div className="text-xs space-y-1.5 text-slate-300 pt-2 border-t border-white/10">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="font-bold text-white">{SITE_CONFIG.hours.weekdays}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="font-bold text-white">{SITE_CONFIG.hours.saturday}</span>
                  </div>
                  <div className="flex justify-between text-rose-400">
                    <span>Sunday</span>
                    <span className="font-bold">{SITE_CONFIG.hours.sunday}</span>
                  </div>
                </div>
              </div>

              {/* WhatsApp Quick Action */}
              <a
                href={`https://wa.me/${SITE_CONFIG.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-sm shadow-xl shadow-emerald-500/20 transition-transform hover:scale-[1.02]"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Instant WhatsApp Concierge Chat</span>
              </a>

            </div>

          </div>

          {/* Right Column: Interactive Map Preview Card & Message Form */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Map Preview Container */}
            <div className="glass-panel rounded-3xl overflow-hidden border border-white/15 relative h-64 w-full shadow-2xl">
              <iframe
                title="ViGan Automotive Workshop Map Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.2913498305096!2d-118.4026!3d34.0736!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d0475b%3A0xe1b44b82d431c183!2sBeverly%20Hills%2C%20CA!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen={false}
                loading="lazy"
              />
            </div>

            {/* Quick Contact Inquiry Form */}
            <div className="glass-panel p-8 rounded-3xl border border-white/15 space-y-6 shadow-2xl">
              <h2 className="text-2xl font-black text-white">SEND A DIRECT INQUIRY</h2>

              <form className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Full Name
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Marcus Vance"
                      required
                      className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 019-2834"
                      required
                      className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="marcus@example.com"
                    required
                    className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Message / Inquiry Details
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your vehicle model, year, and service inquiries..."
                    required
                    className="w-full bg-slate-900 border border-white/15 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-sky-400 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-sm flex items-center justify-center gap-2 shadow-xl shadow-sky-500/25 transition-transform hover:scale-[1.01]"
                >
                  <span>Submit Inquiry</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>

          </div>

        </div>
      </div>

    </div>
  );
}
