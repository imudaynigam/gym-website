"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Camera } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { gymConfig } from "@/config/gymConfig";

interface GalleryItem {
  id: string;
  image: string;
  category: "workouts" | "facilities" | "events";
  title: string;
}

export default function Gallery() {
  const [filter, setFilter] = useState<"all" | "workouts" | "facilities" | "events">("all");
  const { name } = gymConfig.branding;

  const galleryItems: GalleryItem[] = [
    {
      id: "gal-1",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop",
      category: "workouts",
      title: "Heavy Barbell Squats"
    },
    {
      id: "gal-2",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=600&auto=format&fit=crop",
      category: "facilities",
      title: "Championship Strength Area"
    },
    {
      id: "gal-3",
      image: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=600&auto=format&fit=crop",
      category: "workouts",
      title: "Bodybuilding Hypertrophy Class"
    },
    {
      id: "gal-4",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=600&auto=format&fit=crop",
      category: "events",
      title: `${name.toUpperCase()} Games Team Challenge`
    },
    {
      id: "gal-5",
      image: "/facilities/telemetry_cardio.png",
      category: "facilities",
      title: "Telemetry Cardio Zone"
    },
    {
      id: "gal-6",
      image: "https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=600&auto=format&fit=crop",
      category: "events",
      title: "Saturday Circuit Class"
    }
  ];

  const filteredItems = filter === "all"
    ? galleryItems
    : galleryItems.filter((item) => item.category === filter);

  return (
    <section id="gallery" className="relative py-24 bg-background overflow-hidden border-t border-zinc-900/60">
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest">
            OUR GALLERY
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
            THE {name.toUpperCase()} LIFESTYLE
          </h2>
          <p className="mt-4 text-text-secondary text-base md:text-lg">
            A glimpse inside the intensity, recovery spaces, and community events of our facility.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {(["all", "workouts", "facilities", "events"] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                filter === cat
                  ? "bg-primary text-white shadow-lg shadow-red-650/20"
                  : "bg-card border border-zinc-850 text-text-secondary hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-Style Grid with Framer Motion AnimatePresence */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative h-[300px] rounded-3xl overflow-hidden border border-zinc-850 group bg-card"
              >
                {/* Image */}
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover object-center group-hover:scale-103 transition-transform duration-700 select-none pointer-events-none"
                  loading="lazy"
                />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8" />

                {/* Details on Hover */}
                <div className="absolute inset-x-8 bottom-8 z-10 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <div>
                    <span className="text-primary font-bold text-[9px] uppercase tracking-widest">{item.category}</span>
                    <h3 className="text-base font-extrabold text-white uppercase mt-0.5">{item.title}</h3>
                  </div>
                  <div className="w-9 h-9 bg-zinc-950/80 border border-zinc-850 rounded-full flex items-center justify-center text-white">
                    <Camera size={14} />
                  </div>
                </div>

                {/* Badge (always visible) */}
                <div className="absolute top-4 right-4 bg-zinc-950/70 border border-zinc-850 px-3 py-1 rounded text-[9px] uppercase font-bold tracking-wider text-text-secondary select-none">
                  {item.category}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
