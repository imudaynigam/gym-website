"use client";

import React from "react";
import * as LucideIcons from "lucide-react";
import { motion } from "framer-motion";
import { gymConfig } from "@/config/gymConfig";

export default function WhyChooseUs() {
  const { title, subtitle, items } = gymConfig.whyChooseUs;

  return (
    <section id="why-choose-us" className="relative py-24 bg-surface overflow-hidden">
      {/* Decorative backdrop elements */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="text-primary font-bold text-xs uppercase tracking-widest"
          >
            {title}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase"
          >
            THE {gymConfig.branding.logoText.toUpperCase()} DIFFERENCE
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-text-secondary text-base md:text-lg"
          >
            {subtitle}
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item, idx) => {
            // Dynamically resolve icon component from Lucide
            const IconComponent = (LucideIcons as any)[item.icon] || LucideIcons.Award;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="card-glow bg-card border border-zinc-850 p-8 rounded-3xl flex flex-col justify-between"
              >
                <div>
                  {/* Icon Wrapper */}
                  <div className="w-14 h-14 bg-zinc-900 border border-zinc-800 text-primary flex items-center justify-center rounded-2xl mb-6 shadow-md shadow-black/45">
                    <IconComponent size={24} className="stroke-[1.75]" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white tracking-wide uppercase">
                    {item.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-3 text-text-secondary text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Micro accent block */}
                <div className="w-8 h-1 bg-zinc-800 rounded-full mt-8 group-hover:bg-primary transition-colors" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
