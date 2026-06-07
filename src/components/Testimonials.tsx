"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { Star, ArrowLeft, ArrowRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { gymConfig } from "@/config/gymConfig";

export default function Testimonials() {
  const { title, subtitle, googleRating, totalReviews, list } = gymConfig.testimonials;
  const [activeIndex, setActiveIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startAutoPlay = () => {
    stopAutoPlay();
    timerRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % list.length);
    }, 6000);
  };

  const stopAutoPlay = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  useEffect(() => {
    startAutoPlay();
    return () => stopAutoPlay();
  }, [list.length]);

  const handlePrev = () => {
    stopAutoPlay();
    setActiveIndex((prev) => (prev - 1 + list.length) % list.length);
    startAutoPlay();
  };

  const handleNext = () => {
    stopAutoPlay();
    setActiveIndex((prev) => (prev + 1) % list.length);
    startAutoPlay();
  };

  return (
    <section id="reviews" className="relative py-24 bg-background overflow-hidden border-t border-zinc-900/60">
      {/* Visual background details */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-primary/2 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Google Ratings Overview */}
          <div className="lg:col-span-4 flex flex-col justify-center text-left">
            <span className="text-primary font-bold text-xs uppercase tracking-widest">
              {title}
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase leading-none">
              ATHLETES SPEAK
            </h2>
            <p className="mt-4 text-text-secondary text-sm md:text-base leading-relaxed">
              {subtitle}
            </p>

            {/* Google review card */}
            <div className="mt-8 p-6 bg-card border border-zinc-850 rounded-3xl flex items-center gap-5 w-fit">
              {/* Star badge */}
              <div className="w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 flex flex-col items-center justify-center text-primary shadow-lg shadow-black/35">
                <span className="text-xl font-extrabold text-white leading-none">{googleRating}</span>
                <div className="flex gap-0.5 mt-1">
                  <Star size={8} className="fill-amber-500 text-amber-500" />
                </div>
              </div>

              <div>
                <h4 className="text-white text-sm font-bold uppercase tracking-wider">Google Reviews</h4>
                <p className="text-xs text-text-secondary mt-1">Based on {totalReviews}</p>
                <div className="flex items-center gap-1 mt-2 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={14} className="fill-amber-500" />
                  ))}
                </div>
              </div>
            </div>

            {/* Manual Controls */}
            <div className="hidden lg:flex items-center gap-4 mt-8">
              <button
                onClick={handlePrev}
                className="w-12 h-12 bg-zinc-900 border border-zinc-800 text-white rounded-full flex items-center justify-center hover:text-primary hover:border-primary transition-all duration-300 shadow-md"
                aria-label="Previous Review"
              >
                <ArrowLeft size={16} />
              </button>
              <button
                onClick={handleNext}
                className="w-12 h-12 bg-zinc-900 border border-zinc-800 text-white rounded-full flex items-center justify-center hover:text-primary hover:border-primary transition-all duration-300 shadow-md"
                aria-label="Next Review"
              >
                <ArrowRight size={16} />
              </button>
            </div>

          </div>

          {/* Right Column: Dynamic Slide Container */}
          <div className="lg:col-span-8 relative min-h-[300px] flex items-center">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="w-full bg-card border border-zinc-850 p-8 md:p-12 rounded-3xl relative"
              >
                <Quote size={48} className="text-primary/15 absolute top-8 right-8 fill-primary/5 select-none pointer-events-none" />

                {/* Rating Stars */}
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(list[activeIndex].rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-amber-500" />
                  ))}
                </div>

                {/* Review Text */}
                <blockquote className="mt-6 text-white text-base md:text-xl font-medium italic leading-relaxed">
                  "{list[activeIndex].text}"
                </blockquote>

                {/* Reviewer Details */}
                <div className="mt-8 pt-8 border-t border-zinc-900/60 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden border border-zinc-800">
                      <Image
                        src={list[activeIndex].image}
                        alt={list[activeIndex].name}
                        fill
                        className="object-cover object-center"
                      />
                    </div>
                    <div>
                      <h4 className="text-white font-bold text-sm tracking-wide">
                        {list[activeIndex].name}
                      </h4>
                      <p className="text-text-secondary text-xs font-semibold mt-0.5">
                        {list[activeIndex].role}
                      </p>
                    </div>
                  </div>

                  <span className="font-mono text-[10px] text-zinc-700 tracking-wider font-bold">
                    REVIEW_0{activeIndex + 1}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Mobile Controls */}
            <div className="flex lg:hidden items-center justify-center gap-4 mt-6 absolute -bottom-16 left-0 right-0">
              <button
                onClick={handlePrev}
                className="w-10 h-10 bg-zinc-900 border border-zinc-800 text-white rounded-full flex items-center justify-center"
                aria-label="Previous Review"
              >
                <ArrowLeft size={14} />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 bg-zinc-900 border border-zinc-800 text-white rounded-full flex items-center justify-center"
                aria-label="Next Review"
              >
                <ArrowRight size={14} />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
