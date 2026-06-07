"use client";

import React, { useState, useEffect } from "react";
import { X, CheckCircle, Copy, Gift } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { gymConfig } from "@/config/gymConfig";

export default function LeadPopup() {
  const { delaySeconds, title, subtitle, offerText, couponCode } = gymConfig.leadPopup;
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  // Form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState("strength-training");

  useEffect(() => {
    if (isDismissed || isSubmitted) return;

    let bottomTimer: NodeJS.Timeout | null = null;

    const handleScroll = () => {
      // Check if user has scrolled to the absolute bottom (with 30px threshold)
      const isBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 30;

      if (isBottom) {
        // Remove listener once bottom is hit to avoid multiple timers
        window.removeEventListener("scroll", handleScroll);

        // Wait for an adequate amount of time (2 seconds) before showing the popup
        bottomTimer = setTimeout(() => {
          setIsOpen(true);
        }, 2000);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (bottomTimer) clearTimeout(bottomTimer);
    };
  }, [isDismissed, isSubmitted]);

  const handleDismiss = () => {
    setIsOpen(false);
    setIsDismissed(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    // Simulate lead tracking endpoint
    setTimeout(() => {
      setIsSubmitted(true);
    }, 500);
  };

  const copyCoupon = () => {
    navigator.clipboard.writeText(couponCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/80 backdrop-blur-md">
          {/* Modal card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="relative w-full max-w-lg bg-card border border-zinc-850 p-8 md:p-10 rounded-3xl overflow-hidden shadow-2xl"
          >
            {/* Visual glow background */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl pointer-events-none" />

            {/* Close trigger button */}
            <button
              onClick={handleDismiss}
              className="absolute top-6 right-6 text-zinc-400 hover:text-white transition-colors"
              aria-label="Dismiss Offer"
            >
              <X size={20} />
            </button>

            {isSubmitted ? (
              /* Success / Coupon State */
              <div className="flex flex-col items-center text-center py-6">
                <div className="w-16 h-16 bg-success/10 border border-success/20 text-success rounded-full flex items-center justify-center mb-6">
                  <CheckCircle size={32} />
                </div>
                
                <h3 className="text-2xl font-black text-white uppercase tracking-wider">YOUR FREE PASS IS READY!</h3>
                <p className="text-text-secondary text-sm mt-2 max-w-sm leading-relaxed">
                  Use the exclusive passcode below at checkout or show it to our receptionist to claim your free assessment.
                </p>

                {/* Coupon Code copy section */}
                <div className="mt-8 w-full bg-zinc-950 border border-zinc-900 rounded-2xl p-4 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <Gift size={20} className="text-primary flex-shrink-0" />
                    <div>
                      <p className="text-zinc-550 text-[9px] uppercase tracking-wider leading-none">Discount Code</p>
                      <p className="text-white text-base font-extrabold font-mono tracking-wider mt-1">{couponCode}</p>
                    </div>
                  </div>
                  <button
                    onClick={copyCoupon}
                    className="bg-zinc-900 border border-zinc-800 hover:border-primary text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all"
                  >
                    <Copy size={12} />
                    <span>{copied ? "Copied" : "Copy"}</span>
                  </button>
                </div>

                <button
                  onClick={handleDismiss}
                  className="mt-8 text-xs font-bold text-text-secondary hover:text-white uppercase tracking-wider transition-colors"
                >
                  Close & Continue Browsing
                </button>
              </div>
            ) : (
              /* Capture Form State */
              <div className="flex flex-col">
                
                <span className="text-primary font-bold text-xs uppercase tracking-widest">{subtitle}</span>
                <h3 className="text-2xl md:text-3xl font-extrabold text-white uppercase tracking-tight leading-none mt-2">
                  {title}
                </h3>
                <p className="text-text-secondary text-sm mt-3 leading-relaxed">
                  {offerText}
                </p>

                {/* Form fields */}
                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div>
                    <label htmlFor="lead-name" className="text-white text-[10px] font-extrabold uppercase tracking-widest block mb-1.5">First & Last Name</label>
                    <input
                      id="lead-name"
                      type="text"
                      required
                      placeholder="Rahul Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-primary text-white text-sm rounded-xl px-4 py-3 focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="lead-email" className="text-white text-[10px] font-extrabold uppercase tracking-widest block mb-1.5">Email Address</label>
                      <input
                        id="lead-email"
                        type="email"
                        required
                        placeholder="rahul@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-primary text-white text-sm rounded-xl px-4 py-3 focus:outline-none transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="lead-phone" className="text-white text-[10px] font-extrabold uppercase tracking-widest block mb-1.5">Phone Number (Optional)</label>
                      <input
                        id="lead-phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-primary text-white text-sm rounded-xl px-4 py-3 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="lead-interest" className="text-white text-[10px] font-extrabold uppercase tracking-widest block mb-1.5">I am interested in</label>
                    <select
                      id="lead-interest"
                      value={interest}
                      onChange={(e) => setInterest(e.target.value)}
                      className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-primary text-white text-sm rounded-xl px-4 py-3 focus:outline-none transition-colors cursor-pointer"
                    >
                      <option value="strength-training">Strength & Conditioning</option>
                      <option value="crossfit">CrossFit & Gymnastics</option>
                      <option value="hiit">HIIT Cardio Circuits</option>
                      <option value="nutrition">Nutrition & Lifestyle coaching</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-red-700 text-white font-bold uppercase tracking-wider text-xs py-4 rounded-full transition-colors shadow-lg hover:shadow-red-650/15 mt-6"
                  >
                    Activate Coupon Code
                  </button>
                </form>

              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
