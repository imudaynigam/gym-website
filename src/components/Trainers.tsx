"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { gymConfig } from "@/config/gymConfig";

export default function Trainers() {
  const { title, subtitle, list } = gymConfig.trainers;

  return (
    <section id="trainers" className="relative py-24 bg-background overflow-hidden border-t border-zinc-900/60">
      {/* Decorative backdrop elements */}
      <div className="absolute top-1/4 right-0 w-[450px] h-[450px] rounded-full bg-primary/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest">
            {title}
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
            CHAMPIONSHIP MENTORSHIP
          </h2>
          <p className="mt-4 text-text-secondary text-base md:text-lg">
            {subtitle}
          </p>
        </div>

        {/* Trainers Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {list.map((trainer, idx) => (
            <motion.div
              key={trainer.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="card-glow group bg-card border border-zinc-850 rounded-3xl overflow-hidden flex flex-col h-full"
            >
              {/* Photo Area */}
              <div className="relative h-[340px] w-full overflow-hidden bg-zinc-900">
                <Image
                  src={trainer.image}
                  alt={trainer.name}
                  fill
                  className="object-cover object-center group-hover:scale-103 transition-transform duration-500"
                  loading="lazy"
                />
                
                {/* Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-80" />

                {/* Socials Hover Overlay */}
                <div className="absolute bottom-6 right-6 flex flex-col gap-2.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                  {trainer.socials.instagram && (
                    <a
                      href={trainer.socials.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-zinc-950/80 border border-zinc-800 rounded-full flex items-center justify-center text-white hover:text-primary hover:bg-white transition-colors"
                      aria-label="Instagram Link"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                      </svg>
                    </a>
                  )}
                  {trainer.socials.twitter && (
                    <a
                      href={trainer.socials.twitter}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-zinc-950/80 border border-zinc-800 rounded-full flex items-center justify-center text-white hover:text-primary hover:bg-white transition-colors"
                      aria-label="Twitter Link"
                    >
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                      </svg>
                    </a>
                  )}
                  {trainer.socials.linkedin && (
                    <a
                      href={trainer.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-zinc-950/80 border border-zinc-800 rounded-full flex items-center justify-center text-white hover:text-primary hover:bg-white transition-colors"
                      aria-label="Linkedin Link"
                    >
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
                        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                        <rect x="2" y="9" width="4" height="12" />
                        <circle cx="4" cy="4" r="2" />
                      </svg>
                    </a>
                  )}
                </div>
              </div>

              {/* Text / Details Area */}
              <div className="p-8 flex flex-col justify-between flex-grow">
                <div>
                  <span className="text-primary font-bold text-[10px] uppercase tracking-widest">
                    {trainer.role}
                  </span>
                  <h3 className="text-xl font-extrabold text-white tracking-wide uppercase mt-1">
                    {trainer.name}
                  </h3>

                  {/* Meta Specs */}
                  <div className="mt-4 flex flex-col gap-2 pt-4 border-t border-zinc-900/60">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-text-secondary">Specialization:</span>
                      <span className="text-white text-right">{trainer.specialization}</span>
                    </div>
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-text-secondary">Experience:</span>
                      <span className="text-white">{trainer.experience}</span>
                    </div>
                  </div>
                </div>

                {/* Booking Call to Action */}
                <div className="mt-8">
                  <Link
                    href="#contact"
                    className="w-full bg-zinc-900 hover:bg-primary border border-zinc-800 hover:border-primary text-white font-bold uppercase tracking-wider text-xs py-3.5 rounded-full flex items-center justify-center gap-2.5 transition-all duration-350"
                  >
                    <Calendar size={14} />
                    <span>Book Session</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
