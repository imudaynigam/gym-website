"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Dumbbell } from "lucide-react";
import { motion } from "framer-motion";
import { gymConfig } from "@/config/gymConfig";

export default function Programs() {
  const { title, subtitle, list } = gymConfig.programs;

  return (
    <section id="programs" className="relative py-24 bg-surface border-t border-zinc-900/60 overflow-hidden">
      <div className="absolute top-1/4 left-0 w-[500px] h-[500px] rounded-full bg-primary/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="max-w-2xl">
            <span className="text-primary font-bold text-xs uppercase tracking-widest">
              {title}
            </span>
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase leading-none">
              CHOOSE YOUR METHODOLOGY
            </h2>
            <p className="mt-4 text-text-secondary text-base md:text-lg">
              {subtitle}
            </p>
          </div>
          <Link
            href="#contact"
            className="mt-6 md:mt-0 flex items-center gap-2 border border-zinc-800 hover:border-primary text-white hover:text-primary bg-zinc-950 font-bold uppercase tracking-wider text-xs px-6 py-3.5 rounded-full transition-all duration-350"
          >
            <Dumbbell size={14} />
            <span>Request Consult</span>
          </Link>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {list.map((prog, idx) => (
            <motion.div
              key={prog.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="card-glow group bg-card border border-zinc-850 rounded-3xl overflow-hidden flex flex-col h-full"
            >
              {/* Image Container */}
              <div className="relative h-56 w-full overflow-hidden">
                <Image
                  src={prog.image}
                  alt={prog.title}
                  fill
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                {/* Visual gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
              </div>

              {/* Card Body */}
              <div className="p-8 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-xl font-extrabold text-white tracking-wide uppercase group-hover:text-primary transition-colors">
                    {prog.title}
                  </h3>
                  <p className="mt-3 text-text-secondary text-sm leading-relaxed">
                    {prog.description}
                  </p>

                  {/* Bullet Benefits */}
                  <ul className="mt-6 space-y-2.5">
                    {prog.benefits.map((benefit, i) => (
                      <li key={i} className="flex items-center gap-2.5 text-zinc-350 text-xs font-semibold">
                        <div className="flex-shrink-0 w-4 h-4 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                          <Check size={10} strokeWidth={3} />
                        </div>
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card CTA */}
                <div className="mt-8 pt-6 border-t border-zinc-900/60 flex items-center justify-between">
                  <Link
                    href="#contact"
                    className="text-white hover:text-primary text-xs font-bold uppercase tracking-wider transition-colors"
                  >
                    Book Free Pass →
                  </Link>
                  <span className="text-zinc-650 text-xs font-bold font-mono">{gymConfig.branding.logoText.toUpperCase()}_{idx + 1}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
