import Hero from "@/components/sections/Hero";
import BrandsSlider from "@/components/sections/BrandsSlider";
import ServicePreviewSection from "@/components/sections/ServicePreviewSection";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import BeforeAfterSlider from "@/components/sections/BeforeAfterSlider";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import FAQSection from "@/components/sections/FAQSection";
import BlogPreviewSection from "@/components/sections/BlogPreviewSection";
import Link from "next/link";
import { Calendar, Phone, ArrowRight, ShieldCheck } from "lucide-react";
import { SITE_CONFIG } from "@/constants";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Marquee Brands Slider */}
      <BrandsSlider />

      {/* 3. Services Showcase */}
      <ServicePreviewSection />

      {/* 4. Why Choose Us */}
      <WhyChooseUs />

      {/* 5. Draggable Before/After Transformation Slider */}
      <BeforeAfterSlider />

      {/* 6. Testimonials */}
      <TestimonialsSection />

      {/* 7. FAQ Accordion */}
      <FAQSection />

      {/* 8. Blog / Technical Guides Preview */}
      <BlogPreviewSection />

      {/* 9. Final Luxury Call-To-Action Banner */}
      <section className="py-20 bg-gradient-to-r from-sky-900/60 via-slate-950 to-blue-950/80 relative overflow-hidden border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-300 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4 text-sky-400" />
            <span>Certified White-Glove Concierge</span>
          </div>

          <h2 className="text-3xl sm:text-6xl font-black text-white tracking-tight max-w-4xl mx-auto leading-tight">
            READY TO ELEVATE YOUR AUTOMOBILE'S <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-cyan-200">PERFORMANCE?</span>
          </h2>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Reserve your service appointment today and experience zero-compromise precision engineering backed by our 3-Year / 36,000-Mile Guarantee.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <Link
              href="/booking"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-9 py-4 rounded-xl text-slate-950 font-black text-base bg-gradient-to-r from-sky-400 via-cyan-300 to-sky-400 hover:from-sky-300 hover:to-cyan-400 shadow-2xl shadow-sky-500/30 transition-all duration-300 hover:scale-105"
            >
              <Calendar className="w-5 h-5" />
              <span>Book Online Inspection</span>
              <ArrowRight className="w-5 h-5" />
            </Link>

            <a
              href={`tel:${SITE_CONFIG.phone}`}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-white font-bold text-base bg-slate-900/90 hover:bg-slate-800 border border-white/15 backdrop-blur-md transition-all duration-300 hover:scale-105"
            >
              <Phone className="w-4 h-4 text-sky-400" />
              <span>Call Concierge: {SITE_CONFIG.phone}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
