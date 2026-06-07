"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { gymConfig } from "@/config/gymConfig";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Programs", href: "#programs" },
    { name: "Facilities", href: "#facilities" },
    { name: "Memberships", href: "#pricing" },
    { name: "Trainers", href: "#trainers" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-350 ${
          scrolled ? "glassmorphism py-4 shadow-xl" : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="#" className="flex items-center space-x-1 font-bold text-2xl tracking-tighter">
            <span className="text-white">{gymConfig.branding.logoText}</span>
            <span className="text-primary">{gymConfig.branding.logoHighlight}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-text-secondary hover:text-white transition-colors duration-200 text-sm font-medium tracking-wide uppercase"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* CTA Buttons (Desktop) */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href={`tel:${gymConfig.branding.phone.replace(/\s+/g, "")}`}
              className="flex items-center gap-2 text-white hover:text-primary transition-colors text-sm font-semibold"
            >
              <Phone size={16} />
              <span>Call Now</span>
            </a>
            <Link
              href="#contact"
              className="bg-primary hover:bg-red-700 text-white font-semibold text-sm px-6 py-2.5 rounded-full transition-all duration-200 uppercase tracking-wider shadow-lg hover:shadow-red-650/25"
            >
              Join Now
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-white hover:text-primary focus:outline-none transition-colors"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 z-40 bg-background flex flex-col justify-between pt-24 pb-8 px-8 lg:hidden overflow-y-auto"
          >
            {/* Nav Links List */}
            <nav className="flex flex-col space-y-6 text-center my-auto">
              {navLinks.map((link, idx) => (
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={link.name}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-white hover:text-primary transition-colors text-2xl font-bold tracking-wider uppercase block"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            {/* Mobile CTAs */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col space-y-4 items-center"
            >
              <a
                href={`tel:${gymConfig.branding.phone.replace(/\s+/g, "")}`}
                className="flex items-center justify-center gap-2 w-full max-w-sm py-4 border border-zinc-800 rounded-full text-white font-semibold uppercase tracking-wider"
              >
                <Phone size={18} />
                <span>Call Center</span>
              </a>
              <Link
                href="#contact"
                onClick={() => setIsOpen(false)}
                className="bg-primary hover:bg-red-700 text-white font-semibold py-4 w-full max-w-sm rounded-full text-center uppercase tracking-wider shadow-lg shadow-red-650/20 block"
              >
                Book Free Trial
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
