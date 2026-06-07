"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Quote, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { gymConfig } from "@/config/gymConfig";

export default function Transformations() {
  const { title, subtitle, list } = gymConfig.transformations;
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage 0-100

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  const activeTrans = list[activeIndex];

  return (
    <section id="transformations" className="relative py-24 bg-background overflow-hidden border-t border-zinc-900/60">
      {/* Background radial highlight */}
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] rounded-full bg-primary/3 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest">
            {title}
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
            EVIDENCE-BASED RESULTS
          </h2>
          <p className="mt-4 text-text-secondary text-base md:text-lg">
            {subtitle}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center gap-3 mb-12">
          {list.map((item, idx) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveIndex(idx);
                setSliderPosition(50);
              }}
              className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                activeIndex === idx
                  ? "bg-primary text-white shadow-lg shadow-red-650/20"
                  : "bg-card border border-zinc-850 text-text-secondary hover:text-white"
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>

        {/* Transformation Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Slider */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-[440px] aspect-[4/5] rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-950 shadow-2xl no-select">
              
              {/* AFTER Image (Always sits in background on the right) */}
              <Image
                src={activeTrans.afterImage}
                alt={`${activeTrans.name} After`}
                fill
                priority
                className="object-cover object-center pointer-events-none select-none"
              />

              {/* BEFORE Image (Sits on top, clipped dynamically on the left using responsive clipPath) */}
              <div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
              >
                <Image
                  src={activeTrans.beforeImage}
                  alt={`${activeTrans.name} Before`}
                  fill
                  priority
                  className="object-cover object-center pointer-events-none select-none"
                />
              </div>

              {/* Badges (Positioned statically above the slider images) */}
              <div className="absolute top-4 left-4 z-20 bg-black/75 backdrop-blur-sm border border-zinc-850 px-3 py-1 rounded-md text-[10px] font-bold text-white uppercase tracking-wider pointer-events-none select-none">
                Before
              </div>
              <div className="absolute top-4 right-4 z-20 bg-primary/90 border border-primary/20 px-3 py-1 rounded-md text-[10px] font-bold text-white uppercase tracking-wider pointer-events-none select-none">
                After
              </div>

              {/* Slider Controller (Transparent input over the entire image area) */}
              <input
                type="range"
                min="0"
                max="100"
                value={sliderPosition}
                onChange={handleSliderChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                aria-label="Before after image comparison slider"
              />

              {/* Vertical Divider line & handle */}
              <div
                className="absolute top-0 bottom-0 z-20 w-1 bg-white pointer-events-none"
                style={{ left: `${sliderPosition}%` }}
              >
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-primary shadow-xl flex items-center justify-center">
                  <div className="flex gap-0.5">
                    <span className="text-[10px] text-zinc-900 font-extrabold">&lt;</span>
                    <span className="text-[10px] text-zinc-900 font-extrabold">&gt;</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Case Details & Testimonial */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTrans.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
              >
                {/* Result Accent */}
                <div className="inline-flex items-center gap-2 bg-success/15 border border-success/30 px-4 py-1.5 rounded-full text-success font-bold text-xs uppercase tracking-widest w-fit mb-6">
                  <Sparkles size={14} />
                  <span>{activeTrans.resultText}</span>
                </div>

                {/* Testimonial Quote */}
                <div className="relative p-8 bg-card border border-zinc-850 rounded-3xl">
                  <Quote size={36} className="text-primary/15 absolute top-6 right-6 fill-primary/5" />
                  <p className="text-white font-medium text-base md:text-lg italic leading-relaxed">
                    "{activeTrans.testimonial}"
                  </p>
                  
                  <div className="mt-6 pt-6 border-t border-zinc-900/60 flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border border-zinc-800">
                      <Image
                        src={activeTrans.afterImage}
                        alt={activeTrans.name}
                        fill
                        className="object-cover object-center"
                      />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm tracking-wide">{activeTrans.name}</h4>
                      <p className="text-text-secondary text-xs font-medium">Verified {gymConfig.branding.name} Member</p>
                    </div>
                  </div>
                </div>

                {/* Call to Action Promo */}
                <div className="mt-8 p-6 bg-zinc-950 border border-zinc-900 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h5 className="text-white text-sm font-bold uppercase tracking-wider">Are you ready to write your story?</h5>
                    <p className="text-text-secondary text-xs mt-1">Get customized coaching built entirely for your body type.</p>
                  </div>
                  <a
                    href="#contact"
                    className="bg-primary hover:bg-red-700 text-white text-xs font-bold text-center uppercase tracking-wider py-3 px-6 rounded-full transition-colors shadow-lg"
                  >
                    Start My Journey
                  </a>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

        </div>

      </div>
    </section>
  );
}
