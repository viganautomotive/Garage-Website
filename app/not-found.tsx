import Link from "next/link";
import { Wrench, Home, Calendar } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-md w-full glass-panel p-8 sm:p-12 rounded-3xl border border-white/15 text-center space-y-6 shadow-2xl relative z-10">
        <div className="w-16 h-16 rounded-2xl bg-sky-500/20 text-sky-400 border border-sky-400/30 flex items-center justify-center mx-auto">
          <Wrench className="w-8 h-8 animate-bounce" />
        </div>

        <div>
          <span className="font-mono text-xs font-bold text-sky-400 uppercase tracking-widest">
            ERROR 404
          </span>
          <h1 className="text-3xl font-black text-white mt-1">TRACK OUT OF BOUNDS</h1>
          <p className="text-sm text-slate-400 mt-2">
            The page or route you are looking for has been relocated or doesn't exist.
          </p>
        </div>

        <div className="pt-4 flex flex-col gap-3">
          <Link
            href="/"
            className="w-full py-3.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-black text-sm inline-flex items-center justify-center gap-2 shadow-lg shadow-sky-500/20 transition-transform hover:scale-[1.02]"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>

          <Link
            href="/booking"
            className="w-full py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm inline-flex items-center justify-center gap-2 border border-white/10"
          >
            <Calendar className="w-4 h-4 text-sky-400" />
            <span>Book Service Appointment</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
