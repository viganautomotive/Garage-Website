"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Calendar, 
  Clock, 
  Car, 
  User, 
  Phone, 
  Mail, 
  Wrench, 
  ShieldCheck, 
  CheckCircle2, 
  AlertCircle, 
  Sparkles,
  ArrowRight,
  Copy,
  Check
} from "lucide-react";
import { SERVICES, BRANDS } from "@/constants";
import { formatCurrency } from "@/lib/utils";

const bookingSchema = z.object({
  fullName: z.string().min(2, "Full name is required"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Valid 10-digit phone number required"),
  vehicleBrand: z.string().min(1, "Please select vehicle brand"),
  vehicleModel: z.string().min(1, "Vehicle model is required"),
  vehicleYear: z.string().min(4, "4-digit year required"),
  serviceId: z.string().min(1, "Please select a service"),
  preferredDate: z.string().min(1, "Select preferred date"),
  preferredTime: z.string().min(1, "Select preferred time slot"),
  notes: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingSchema>;

export default function BookingEngine({ initialServiceId }: { initialServiceId?: string }) {
  const [step, setStep] = useState(1);
  const [confirmedCode, setConfirmedCode] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      serviceId: initialServiceId || "oil-change",
      vehicleBrand: "Porsche",
      vehicleYear: "2023",
      preferredTime: "09:00 AM",
    },
  });

  const selectedServiceId = watch("serviceId");
  const selectedService = SERVICES.find((s) => s.id === selectedServiceId) || SERVICES[0];

  const onSubmit = async (data: BookingFormValues) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    const randomTicket = "VIGAN-" + Math.floor(10000 + Math.random() * 90000);
    setConfirmedCode(randomTicket);
  };

  const copyCode = () => {
    if (confirmedCode) {
      navigator.clipboard.writeText(confirmedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 3000);
    }
  };

  if (confirmedCode) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-2xl mx-auto glass-panel p-8 sm:p-12 rounded-3xl border border-emerald-500/40 text-center space-y-6 shadow-2xl shadow-emerald-500/10"
      >
        <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div>
          <span className="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">
            Booking Confirmed
          </span>
          <h2 className="text-3xl font-black text-white mt-3">APPOINTMENT RESERVED</h2>
          <p className="text-sm text-slate-300 mt-2 max-w-md mx-auto">
            Our concierge manager will contact you within 15 minutes to confirm flatbed transport or luxury loaner vehicle details.
          </p>
        </div>

        {/* Confirmation Ticket Card */}
        <div className="p-6 rounded-2xl bg-slate-900 border border-white/10 text-left space-y-4 max-w-md mx-auto">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="text-xs text-slate-400 font-semibold uppercase">Confirmation Code</span>
            <div className="flex items-center gap-2">
              <span className="text-lg font-mono font-black text-sky-400">{confirmedCode}</span>
              <button
                onClick={copyCode}
                className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
                title="Copy Code"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="text-slate-500 block">Selected Service</span>
              <span className="font-bold text-white">{selectedService.title}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Est. Cost</span>
              <span className="font-mono font-bold text-emerald-400">{formatCurrency(selectedService.priceStart)}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Date & Time</span>
              <span className="font-bold text-white">{watch("preferredDate")} @ {watch("preferredTime")}</span>
            </div>
            <div>
              <span className="text-slate-500 block">Vehicle</span>
              <span className="font-bold text-white">{watch("vehicleBrand")} {watch("vehicleModel")}</span>
            </div>
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={() => {
              setConfirmedCode(null);
              setStep(1);
            }}
            className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs border border-white/10"
          >
            Book Another Vehicle
          </button>
          <a
            href="/"
            className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs shadow-lg shadow-sky-500/20"
          >
            Return to Homepage
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      {/* Wizard Progress Indicator */}
      <div className="flex items-center justify-between max-w-lg mx-auto mb-10 text-xs font-bold">
        {[
          { num: 1, title: "Vehicle & Service" },
          { num: 2, title: "Schedule Slot" },
          { num: 3, title: "Contact Details" },
        ].map((s) => (
          <div key={s.num} className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center font-mono ${
                step >= s.num
                  ? "bg-sky-500 text-slate-950 font-black shadow-lg shadow-sky-500/30"
                  : "bg-slate-800 text-slate-500 border border-white/10"
              }`}
            >
              {s.num}
            </div>
            <span className={step >= s.num ? "text-white" : "text-slate-500"}>
              {s.title}
            </span>
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Form Fields Container */}
        <div className="lg:col-span-8 glass-panel p-6 sm:p-10 rounded-3xl border border-white/15 shadow-2xl space-y-6">
          
          {/* STEP 1: Vehicle & Service */}
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <Car className="w-5 h-5 text-sky-400" />
                Select Vehicle & Service
              </h3>

              {/* Brand Selector */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Vehicle Brand / Marques
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {BRANDS.map((b) => (
                    <button
                      type="button"
                      key={b.name}
                      onClick={() => setValue("vehicleBrand", b.name)}
                      className={`p-3 rounded-2xl text-xs font-bold border transition-all text-center ${
                        watch("vehicleBrand") === b.name
                          ? "bg-sky-500/20 border-sky-400 text-sky-300 shadow-md shadow-sky-500/20"
                          : "bg-slate-900/60 border-white/10 text-slate-300 hover:bg-slate-800"
                      }`}
                    >
                      {b.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Model & Year */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Model (e.g. GT3 RS, AMG G63, M5)
                  </label>
                  <input
                    type="text"
                    {...register("vehicleModel")}
                    placeholder="e.g. 911 Carrera 4S"
                    className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400"
                  />
                  {errors.vehicleModel && (
                    <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.vehicleModel.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Model Year
                  </label>
                  <input
                    type="text"
                    {...register("vehicleYear")}
                    placeholder="2023"
                    className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400"
                  />
                  {errors.vehicleYear && (
                    <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.vehicleYear.message}
                    </p>
                  )}
                </div>
              </div>

              {/* Service Dropdown */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Requested Master Service
                </label>
                <select
                  {...register("serviceId")}
                  className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400"
                >
                  {SERVICES.map((s) => (
                    <option key={s.id} value={s.id} className="bg-slate-900 text-white">
                      {s.title} — from {formatCurrency(s.priceStart)} ({s.estimatedTime})
                    </option>
                  ))}
                </select>
              </div>

              <div className="pt-4 text-right">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm inline-flex items-center gap-2 shadow-lg shadow-sky-500/20"
                >
                  <span>Continue to Schedule</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 2: Preferred Date & Time */}
          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <Calendar className="w-5 h-5 text-sky-400" />
                Select Preferred Date & Slot
              </h3>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Preferred Date
                </label>
                <input
                  type="date"
                  {...register("preferredDate")}
                  className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400"
                />
                {errors.preferredDate && (
                  <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.preferredDate.message}
                  </p>
                )}
              </div>

              {/* Time Slots Grid */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Available Concierge Time Slots
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                  {["08:00 AM", "09:30 AM", "11:00 AM", "01:30 PM", "03:00 PM", "04:30 PM"].map((slot) => (
                    <button
                      type="button"
                      key={slot}
                      onClick={() => setValue("preferredTime", slot)}
                      className={`py-3 rounded-xl text-xs font-bold border transition-all text-center ${
                        watch("preferredTime") === slot
                          ? "bg-sky-500 border-sky-400 text-slate-950 shadow-md shadow-sky-500/20 font-black"
                          : "bg-slate-900 border-white/10 text-slate-300 hover:bg-slate-800"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold text-sm border border-white/10"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-6 py-3 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm inline-flex items-center gap-2 shadow-lg shadow-sky-500/20"
                >
                  <span>Continue to Customer Info</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP 3: Customer Info */}
          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <h3 className="text-xl font-black text-white flex items-center gap-2">
                <User className="w-5 h-5 text-sky-400" />
                Customer Contact Details
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    {...register("fullName")}
                    placeholder="e.g. Marcus Vance"
                    className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    {...register("phone")}
                    placeholder="+1 (555) 019-2834"
                    className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400"
                  />
                  {errors.phone && (
                    <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.phone.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  {...register("email")}
                  placeholder="marcus@example.com"
                  className="w-full bg-slate-900 border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-sky-400"
                />
                {errors.email && (
                  <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" /> {errors.email.message}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Special Instructions / Symptom Description (Optional)
                </label>
                <textarea
                  {...register("notes")}
                  rows={3}
                  placeholder="Describe any check engine warnings, strange squeaks, or specific requests..."
                  className="w-full bg-slate-900 border border-white/15 rounded-xl p-4 text-sm text-white focus:outline-none focus:border-sky-400 resize-none"
                />
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold text-sm border border-white/10"
                >
                  Back
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3.5 rounded-xl bg-gradient-to-r from-sky-400 to-blue-500 text-slate-950 font-black text-sm inline-flex items-center gap-2 shadow-xl shadow-sky-500/25 hover:scale-[1.02] transition-transform disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Confirming Reservation...</span>
                  ) : (
                    <>
                      <span>Confirm Service Booking</span>
                      <CheckCircle2 className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}

        </div>

        {/* Real-time Summary Card (Right Column) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-white/15 space-y-4 shadow-xl">
            <h4 className="text-xs uppercase font-bold text-slate-400 tracking-wider">
              Booking Estimate Summary
            </h4>

            <div className="p-4 rounded-2xl bg-slate-900 border border-white/10 space-y-3">
              <h3 className="text-base font-bold text-white">{selectedService.title}</h3>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Estimated Turnaround</span>
                <span className="font-bold text-amber-400 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {selectedService.estimatedTime}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs pt-2 border-t border-white/10">
                <span className="text-slate-400">Starting Price</span>
                <span className="font-mono font-black text-lg text-sky-400">
                  {formatCurrency(selectedService.priceStart)}
                </span>
              </div>
            </div>

            <div className="space-y-2 text-xs text-slate-300">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Includes 3-Year / 36k Mile Warranty</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Complimentary Hand Exterior Wash</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Live HD Video Diagnostic Report</span>
              </div>
            </div>
          </div>
        </div>

      </form>
    </div>
  );
}
