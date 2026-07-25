import BookingEngine from "@/components/sections/BookingEngine";
import { ShieldCheck, Calendar } from "lucide-react";

export const metadata = {
  title: "Online Service Booking & Concierge Reservation",
  description: "Schedule your luxury automotive service, performance tune, or detailing appointment online with ViGan Automotive.",
};

export default function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  return (
    <div className="pt-28 pb-24 bg-slate-950 text-white min-h-screen">
      
      {/* Header */}
      <section className="py-12 text-center max-w-4xl mx-auto px-4 space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-400/30 text-sky-400 text-xs font-bold uppercase tracking-wider">
          <Calendar className="w-3.5 h-3.5" />
          <span>Concierge Reservation Engine</span>
        </div>
        <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
          SCHEDULE YOUR <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-400 to-cyan-200">APPOINTMENT</span>
        </h1>
        <p className="text-slate-300 text-base max-w-2xl mx-auto">
          Instant confirmation with zero waiting. Complimentary flatbed pickup and luxury loaner options included.
        </p>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <BookingEngine />
      </div>

    </div>
  );
}
