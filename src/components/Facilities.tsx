"use client";

import React from "react";
import Image from "next/image";
import { Maximize2 } from "lucide-react";
import { motion } from "framer-motion";
import { gymConfig } from "@/config/gymConfig";

export default function Facilities() {
  const { title, subtitle, list } = gymConfig.facilities;

  // CSS class mapping for Bento Grid layout
  const gridClasses: Record<string, string> = {
    "strength-zone": "col-span-1 md:col-span-12 lg:col-span-8 row-span-1 lg:row-span-2 h-[320px] lg:h-[520px]",
    "cardio-hub": "col-span-1 md:col-span-6 lg:col-span-4 h-[240px] lg:h-[248px]",
    "recovery-lounge": "col-span-1 md:col-span-6 lg:col-span-4 h-[240px] lg:h-[248px]",
    "cafe": "col-span-1 md:col-span-6 lg:col-span-4 h-[240px] lg:h-[248px]",
    "lockers": "col-span-1 md:col-span-6 lg:col-span-8 h-[240px] lg:h-[248px]"
  };

  return (
    <section id="facilities" className="relative py-24 bg-surface border-t border-zinc-900/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest">
            {title}
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
            VISIT THE SANCTUARY
          </h2>
          <p className="mt-4 text-text-secondary text-base md:text-lg">
            {subtitle}
          </p>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-auto">
          {list.map((facility, idx) => {
            const gridClass = gridClasses[facility.id] || "col-span-1 md:col-span-6 h-[250px]";

            return (
              <motion.div
                key={facility.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className={`${gridClass} relative rounded-3xl overflow-hidden border border-zinc-850 group bg-card`}
              >
                {/* Image */}
                <Image
                  src={facility.image}
                  alt={facility.title}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-700 select-none pointer-events-none"
                  loading="lazy"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent group-hover:via-zinc-950/50 transition-colors duration-300" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <div className="flex items-end justify-between gap-4">
                    <div className="max-w-[85%]">
                      <h3 className="text-xl font-extrabold text-white tracking-wide uppercase group-hover:text-primary transition-colors">
                        {facility.title}
                      </h3>
                      <p className="mt-2 text-zinc-350 text-xs md:text-sm leading-relaxed max-w-lg opacity-0 group-hover:opacity-100 h-0 group-hover:h-auto overflow-hidden transition-all duration-300">
                        {facility.description}
                      </p>
                    </div>

                    {/* Scale In Icon */}
                    <div className="w-10 h-10 bg-zinc-950/80 border border-zinc-800 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-350 transform scale-75 group-hover:scale-100">
                      <Maximize2 size={16} />
                    </div>
                  </div>
                </div>

                {/* Visual grid accent code */}
                <div className="absolute top-6 right-6 font-mono text-[10px] text-zinc-700 tracking-widest font-semibold select-none">
                  FCLTY_{idx + 1}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
