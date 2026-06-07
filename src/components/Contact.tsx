"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, Clock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { gymConfig } from "@/config/gymConfig";

export default function Contact() {
  const { name, phone, email, address, googleMapsEmbedUrl } = gymConfig.branding;
  const [activeForm, setActiveForm] = useState<"trial" | "message">("trial");
  
  // Trial Form State
  const [trialName, setTrialName] = useState("");
  const [trialEmail, setTrialEmail] = useState("");
  const [trialPhone, setTrialPhone] = useState("");
  const [trialProgram, setTrialProgram] = useState("strength-training");
  const [trialSuccess, setTrialSuccess] = useState(false);

  // Message Form State
  const [msgName, setMsgName] = useState("");
  const [msgEmail, setMsgEmail] = useState("");
  const [msgText, setMsgText] = useState("");
  const [msgSuccess, setMsgSuccess] = useState(false);

  const handleTrialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trialName || !trialEmail || !trialPhone) return;
    
    // Simulate API request
    setTimeout(() => {
      setTrialSuccess(true);
      // clear
      setTrialName("");
      setTrialEmail("");
      setTrialPhone("");
    }, 800);
  };

  const handleMsgSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgName || !msgEmail || !msgText) return;

    // Simulate API request
    setTimeout(() => {
      setMsgSuccess(true);
      // clear
      setMsgName("");
      setMsgEmail("");
      setMsgText("");
    }, 800);
  };

  return (
    <section id="contact" className="relative py-24 bg-background overflow-hidden border-t border-zinc-900/60">
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest">
            GET IN TOUCH
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase leading-none">
            START YOUR EVOLUTION
          </h2>
          <p className="mt-4 text-text-secondary text-base md:text-lg">
            Ready to claim your free pass or have questions? Contact us or drop a message below.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Details & Map */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            
            {/* Quick details */}
            <div className="space-y-6">
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-card border border-zinc-850 text-primary flex items-center justify-center rounded-2xl flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold uppercase tracking-wider">Facility Location</h4>
                  <p className="text-text-secondary text-sm mt-1">{address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-card border border-zinc-850 text-primary flex items-center justify-center rounded-2xl flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold uppercase tracking-wider">Call Center</h4>
                  <a
                    href={`tel:${phone.replace(/\s+/g, "")}`}
                    className="text-text-secondary hover:text-white text-sm mt-1 block transition-colors"
                  >
                    {phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-card border border-zinc-850 text-primary flex items-center justify-center rounded-2xl flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold uppercase tracking-wider">Corporate Email</h4>
                  <a
                    href={`mailto:${email}`}
                    className="text-text-secondary hover:text-white text-sm mt-1 block transition-colors"
                  >
                    {email}
                  </a>
                </div>
              </div>

              {/* Opening hours list */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-card border border-zinc-850 text-primary flex items-center justify-center rounded-2xl flex-shrink-0">
                  <Clock size={20} />
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold uppercase tracking-wider">Weekly Operating Hours</h4>
                  <div className="text-text-secondary text-xs mt-1 space-y-1 font-semibold">
                    <p>Mon - Sat: 5:00 AM - 10:00 PM</p>
                    <p>Sunday: 8:00 AM - 10:00 PM</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Google Map dark styling overlay wrapper */}
            <div className="relative w-full h-[220px] rounded-3xl overflow-hidden border border-zinc-850 shadow-md">
              <iframe
                title={`${name} Map`}
                src={googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  filter: "invert(90%) hue-rotate(180deg) grayscale(100%) contrast(90%)",
                }}
                allowFullScreen={false}
                loading="lazy"
              />
            </div>

          </div>

          {/* Right Column: Dynamic Form Switcher */}
          <div className="lg:col-span-7 bg-card border border-zinc-850 p-8 md:p-10 rounded-3xl flex flex-col">
            
            {/* Form Switch tabs */}
            <div className="flex bg-zinc-900 border border-zinc-800 p-1 rounded-full w-full mb-8">
              <button
                onClick={() => {
                  setActiveForm("trial");
                  setTrialSuccess(false);
                }}
                className={`flex-1 text-center py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeForm === "trial"
                    ? "bg-primary text-white"
                    : "text-text-secondary hover:text-white"
                }`}
              >
                Book Free Trial Pass
              </button>
              <button
                onClick={() => {
                  setActiveForm("message");
                  setMsgSuccess(false);
                }}
                className={`flex-1 text-center py-3 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeForm === "message"
                    ? "bg-primary text-white"
                    : "text-text-secondary hover:text-white"
                }`}
              >
                Send Us Message
              </button>
            </div>

            {/* Render Forms */}
            <div className="flex-grow flex flex-col justify-center">
              
              <AnimatePresence mode="wait">
                {activeForm === "trial" ? (
                  <motion.div
                    key="trial-form"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.25 }}
                  >
                    {trialSuccess ? (
                      <div className="flex flex-col items-center text-center py-10">
                        <CheckCircle size={56} className="text-success mb-4" />
                        <h4 className="text-white text-xl font-bold uppercase tracking-wider">Free Trial pass Booked!</h4>
                        <p className="text-text-secondary text-sm mt-2 max-w-sm">
                          Awesome! Your complimentary trial code has been generated. We've sent details to your email and phone number. See you on the turf!
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleTrialSubmit} className="space-y-5">
                        
                        <div>
                          <label htmlFor="trial-name" className="text-white text-[10px] font-extrabold uppercase tracking-widest block mb-2">Full Name</label>
                          <input
                            id="trial-name"
                            type="text"
                            required
                            placeholder="Rahul Sharma"
                            value={trialName}
                            onChange={(e) => setTrialName(e.target.value)}
                            className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-primary text-white text-sm rounded-xl px-5 py-3.5 focus:outline-none transition-colors"
                          />
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label htmlFor="trial-email" className="text-white text-[10px] font-extrabold uppercase tracking-widest block mb-2">Email Address</label>
                            <input
                              id="trial-email"
                              type="email"
                              required
                              placeholder="rahul@example.com"
                              value={trialEmail}
                              onChange={(e) => setTrialEmail(e.target.value)}
                              className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-primary text-white text-sm rounded-xl px-5 py-3.5 focus:outline-none transition-colors"
                            />
                          </div>
                          <div>
                            <label htmlFor="trial-phone" className="text-white text-[10px] font-extrabold uppercase tracking-widest block mb-2">Phone Number</label>
                            <input
                              id="trial-phone"
                              type="tel"
                              required
                              placeholder="+91 98765 43210"
                              value={trialPhone}
                              onChange={(e) => setTrialPhone(e.target.value)}
                              className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-primary text-white text-sm rounded-xl px-5 py-3.5 focus:outline-none transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="trial-program" className="text-white text-[10px] font-extrabold uppercase tracking-widest block mb-2">Select Primary Discipline</label>
                          <select
                            id="trial-program"
                            value={trialProgram}
                            onChange={(e) => setTrialProgram(e.target.value)}
                            className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-primary text-white text-sm rounded-xl px-5 py-3.5 focus:outline-none transition-colors cursor-pointer"
                          >
                            <option value="strength-training">Strength & barbell Coaching</option>
                            <option value="bodybuilding">Bodybuilding & sculpting</option>
                            <option value="crossfit">CrossFit & conditioning</option>
                            <option value="hiit">HIIT Cardio Circuits</option>
                            <option value="personal">1-on-1 private training</option>
                          </select>
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-primary hover:bg-red-700 text-white font-bold uppercase tracking-wider text-xs py-4 rounded-full flex items-center justify-center gap-2.5 transition-colors shadow-lg hover:shadow-red-650/20 mt-6"
                        >
                          <Send size={14} />
                          <span>Get Free Access Code</span>
                        </button>

                      </form>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key="msg-form"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.25 }}
                  >
                    {msgSuccess ? (
                      <div className="flex flex-col items-center text-center py-10">
                        <CheckCircle size={56} className="text-success mb-4" />
                        <h4 className="text-white text-xl font-bold uppercase tracking-wider">Message Delivered</h4>
                        <p className="text-text-secondary text-sm mt-2 max-w-sm">
                          Thank you for reaching out. A representative from the {name} team will contact you back at your email within 24 hours.
                        </p>
                      </div>
                    ) : (
                      <form onSubmit={handleMsgSubmit} className="space-y-5">
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                          <div>
                            <label htmlFor="msg-name" className="text-white text-[10px] font-extrabold uppercase tracking-widest block mb-2">Name</label>
                            <input
                              id="msg-name"
                              type="text"
                              required
                              placeholder="Priyanshu Patel"
                              value={msgName}
                              onChange={(e) => setMsgName(e.target.value)}
                              className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-primary text-white text-sm rounded-xl px-5 py-3.5 focus:outline-none transition-colors"
                            />
                          </div>
                          <div>
                            <label htmlFor="msg-email" className="text-white text-[10px] font-extrabold uppercase tracking-widest block mb-2">Email</label>
                            <input
                              id="msg-email"
                              type="email"
                              required
                              placeholder="priyanshu@example.com"
                              value={msgEmail}
                              onChange={(e) => setMsgEmail(e.target.value)}
                              className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-primary text-white text-sm rounded-xl px-5 py-3.5 focus:outline-none transition-colors"
                            />
                          </div>
                        </div>

                        <div>
                          <label htmlFor="msg-text" className="text-white text-[10px] font-extrabold uppercase tracking-widest block mb-2">How can we help you?</label>
                          <textarea
                            id="msg-text"
                            required
                            rows={5}
                            placeholder="Write your details, question, or membership interest..."
                            value={msgText}
                            onChange={(e) => setMsgText(e.target.value)}
                            className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-primary text-white text-sm rounded-xl px-5 py-3.5 focus:outline-none transition-colors resize-none"
                          />
                        </div>

                        <button
                          type="submit"
                          className="w-full bg-primary hover:bg-red-700 text-white font-bold uppercase tracking-wider text-xs py-4 rounded-full flex items-center justify-center gap-2.5 transition-colors shadow-lg hover:shadow-red-650/20 mt-6"
                        >
                          <Send size={14} />
                          <span>Send message</span>
                        </button>

                      </form>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
