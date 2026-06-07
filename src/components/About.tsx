"use client";

import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import { Quote } from "lucide-react";
import { motion } from "framer-motion";
import { gymConfig } from "@/config/gymConfig";

function AnimatedCounter({ value, duration = 1.5 }: { value: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const currentRef = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
        }
      },
      { threshold: 0.1 }
    );
    
    if (currentRef) {
      observer.observe(currentRef);
    }
    
    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, []);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = value;
    if (start === end) return;

    const totalMiliseconds = duration * 1000;
    const stepTime = 30; // ms per frame
    const stepsCount = totalMiliseconds / stepTime;
    const increment = Math.ceil(end / stepsCount);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, value, duration]);

  return <span ref={ref}>{count.toLocaleString()}</span>;
}

export default function About() {
  const { title, subtitle, founderName, founderRole, founderImage, storyParagraphs, stats } = gymConfig.about;

  return (
    <section id="about" className="relative py-24 bg-background overflow-hidden border-t border-zinc-900/60">
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Images Grid */}
          <div className="lg:col-span-5 relative w-full h-[300px] sm:h-[400px] lg:h-[550px]">
            {/* Primary Main Image */}
            <div className="absolute inset-0 rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl">
              <Image
                src={founderImage}
                alt="Marcus Sterling - Founder"
                fill
                className="object-cover object-center"
                loading="lazy"
              />
              {/* Overlay vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-85" />
            </div>

            {/* Floating Info card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="absolute bottom-6 left-6 right-6 bg-zinc-950/85 border border-zinc-850 p-6 rounded-2xl backdrop-blur-md shadow-xl"
            >
              <Quote size={20} className="text-primary mb-3 fill-primary/10" />
              <p className="text-white font-medium text-sm italic leading-relaxed">
                "We don't sell memberships. We provide structure, discipline, and guaranteed life-altering physical transformations."
              </p>
              <div className="mt-4 flex flex-col">
                <span className="text-white text-sm font-bold tracking-wide">{founderName}</span>
                <span className="text-text-secondary text-xs">{founderRole}</span>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Copy & Stats */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            {/* Tagline */}
            <span className="text-primary font-bold text-xs uppercase tracking-widest">
              {title}
            </span>
            
            {/* Section Headline */}
            <h2 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase leading-none">
              WE FORGE ELITE ATHLETES.
            </h2>
            
            <p className="mt-4 text-text-secondary text-sm md:text-base leading-relaxed font-semibold">
              {subtitle}
            </p>

            {/* Story */}
            <div className="mt-6 space-y-4 text-text-secondary text-sm md:text-base leading-relaxed">
              {storyParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            {/* Core Mission & Vision */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 p-6 bg-surface border border-zinc-850 rounded-2xl">
              <div>
                <h4 className="text-white text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Our Mission
                </h4>
                <p className="mt-2 text-text-secondary text-xs leading-relaxed">
                  To empower individuals to command control over their physical potential through structured, elite strength and conditioning programming.
                </p>
              </div>
              <div>
                <h4 className="text-white text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Our Vision
                </h4>
                <p className="mt-2 text-text-secondary text-xs leading-relaxed">
                  To create the global standard in functional fitness training and provide a premium sanctuary for physical development.
                </p>
              </div>
            </div>

            {/* Stats Block */}
            <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-6 pt-8 border-t border-zinc-900/60">
              {stats.map((stat, i) => (
                <div key={i} className="text-center sm:text-left">
                  <div className="text-3xl md:text-4xl font-extrabold text-white tracking-tight leading-none uppercase">
                    <AnimatedCounter value={stat.value} />
                    <span className="text-primary">{stat.suffix}</span>
                  </div>
                  <div className="mt-2 text-xs text-text-secondary uppercase tracking-wider font-semibold">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
