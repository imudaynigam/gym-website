"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, Shield, Users, Clock, Award } from "lucide-react";
import { motion } from "framer-motion";
import { gymConfig } from "@/config/gymConfig";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-28 pb-16 overflow-hidden bg-background">
      {/* Background Image Overlay with Dark Vignette */}
      <div className="absolute inset-0 z-0">
        <Image
          src={gymConfig.hero.bgImage}
          alt="Premium Gym Background"
          fill
          priority
          quality={85}
          className="object-cover object-center opacity-30 select-none pointer-events-none"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/30" />
        <div className="absolute inset-y-0 left-0 w-full lg:w-1/2 bg-gradient-to-r from-background to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column: Copy & CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left">
          {/* Tagline Accent */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-1.5 rounded-full text-primary font-bold text-xs uppercase tracking-widest w-fit mb-6"
          >
            <Award size={14} />
            <span>Kanpur's #1 Luxury Fitness Club</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-none text-white uppercase"
          >
            {gymConfig.hero.headline}{" "}
            <span className="text-primary-gradient block mt-1">
              {gymConfig.hero.headlineHighlight}
            </span>
          </motion.h1>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mt-6 text-base md:text-xl text-text-secondary max-w-xl leading-relaxed"
          >
            {gymConfig.hero.subheadline}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
          >
            <Link
              href="#contact"
              className="bg-primary hover:bg-red-700 text-white font-bold text-center uppercase tracking-wider px-8 py-4 rounded-full transition-all duration-300 shadow-lg shadow-red-650/25 hover:-translate-y-0.5"
            >
              {gymConfig.hero.ctaPrimary}
            </Link>
            <Link
              href="#pricing"
              className="border border-zinc-800 hover:border-white bg-zinc-950/40 hover:bg-zinc-900/40 backdrop-blur-sm text-white font-bold text-center uppercase tracking-wider px-8 py-4 rounded-full transition-all duration-300 hover:-translate-y-0.5"
            >
              {gymConfig.hero.ctaSecondary}
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="mt-12 pt-8 border-t border-zinc-900/60 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-zinc-900 rounded-xl text-primary">
                <Users size={20} />
              </div>
              <div>
                <p className="text-white font-bold leading-none">{gymConfig.hero.trustIndicators.membersCount}</p>
                <p className="text-xs text-text-secondary mt-1">Active Members</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-zinc-900 rounded-xl text-amber-500">
                <Star size={20} className="fill-amber-500" />
              </div>
              <div>
                <p className="text-white font-bold leading-none">{gymConfig.hero.trustIndicators.rating}</p>
                <p className="text-xs text-text-secondary mt-1">Google Reviews</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-zinc-900 rounded-xl text-primary">
                <Shield size={20} />
              </div>
              <div>
                <p className="text-white font-bold leading-none">Certified</p>
                <p className="text-xs text-text-secondary mt-1">Elite Coaches</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-zinc-900 rounded-xl text-primary">
                <Clock size={20} />
              </div>
              <div>
                <p className="text-white font-bold leading-none">Daily Access</p>
                <p className="text-xs text-text-secondary mt-1">5:00 AM - 10:00 PM</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Premium Visual & Subtle Floating Plate */}
        <div className="lg:col-span-5 flex justify-center items-center relative h-[380px] md:h-[500px] w-full">
          {/* Glassmorphic floating weight plate */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-96 md:h-96 rounded-full flex items-center justify-center bg-zinc-900/25 border border-zinc-800/40 backdrop-blur-md shadow-2xl overflow-hidden"
          >
            {/* Soft inner glow */}
            <div className="absolute inset-0 bg-radial-gradient from-primary/10 via-transparent to-transparent pointer-events-none" />

            {/* Rotating SVG plate details */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
              className="absolute inset-6 sm:inset-10 flex items-center justify-center opacity-85"
            >
              <svg viewBox="0 0 100 100" className="w-full h-full text-zinc-700/60 fill-none">
                <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="1" strokeDasharray="3,3" />
                <circle cx="50" cy="50" r="38" stroke="currentColor" strokeWidth="0.5" />
                {/* Plate markings */}
                <path d="M 50 12 L 50 20 M 50 80 L 50 88 M 12 50 L 20 50 M 80 50 L 88 50" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <text x="50" y="30" fill="#A0A0A0" fontSize="5" fontWeight="bold" textAnchor="middle" letterSpacing="1">{gymConfig.branding.logoText.toUpperCase()}</text>
                <text x="50" y="74" fill="#FF2E2E" fontSize="6" fontWeight="bold" textAnchor="middle" letterSpacing="1">25 KG</text>
              </svg>
            </motion.div>

            {/* Central hub element */}
            <div className="relative w-20 h-20 sm:w-28 sm:h-28 rounded-full bg-zinc-950 border-2 border-zinc-800 flex items-center justify-center shadow-lg">
              <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full border border-zinc-700 bg-zinc-900 flex items-center justify-center">
                {/* Weight bar collar hole */}
                <div className="w-4 h-4 sm:w-6 sm:h-6 rounded-full bg-black shadow-inner" />
              </div>
            </div>

            {/* Glowing accents floating in background */}
            <div className="absolute top-8 left-8 w-24 h-24 rounded-full bg-primary/15 blur-2xl" />
            <div className="absolute bottom-8 right-8 w-24 h-24 rounded-full bg-zinc-100/5 blur-2xl" />
          </motion.div>

          {/* Additional small floating element */}
          <motion.div
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute top-10 right-4 md:right-10 p-4 bg-zinc-900/90 border border-zinc-850 rounded-2xl backdrop-blur-md shadow-lg flex items-center gap-3 select-none pointer-events-none"
          >
            <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
            <span className="text-white text-xs font-bold uppercase tracking-wider">Join Next Class</span>
          </motion.div>

          {/* Another floating card */}
          <motion.div
            animate={{
              y: [0, 10, 0],
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute bottom-10 left-4 md:left-10 p-4 bg-zinc-900/90 border border-zinc-850 rounded-2xl backdrop-blur-md shadow-lg flex items-center gap-3 select-none pointer-events-none"
          >
            <div className="w-2.5 h-2.5 rounded-full bg-success animate-pulse" />
            <span className="text-white text-xs font-bold uppercase tracking-wider">Open Daily</span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
