import { Wrench } from "lucide-react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center space-y-4">
      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-400 to-blue-600 flex items-center justify-center text-slate-950 shadow-2xl shadow-sky-500/40 animate-pulse">
        <Wrench className="w-8 h-8 animate-spin" style={{ animationDuration: "3s" }} />
      </div>
      <div className="text-center space-y-1">
        <span className="text-sm font-black text-white tracking-widest uppercase">
          ViGan<span className="text-sky-400"> Automotive</span>
        </span>
        <p className="text-xs text-slate-400 font-mono">Calibrating Diagnostic Telemetry...</p>
      </div>
    </div>
  );
}
