"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Mail, Send, CheckCircle, MapPin, Phone } from "lucide-react";
import { gymConfig } from "@/config/gymConfig";

export default function Footer() {
  const { name, logoText, logoHighlight, phone, email, address } = gymConfig.branding;
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail) return;

    // Simulate newsletter API request
    setTimeout(() => {
      setIsSubscribed(true);
      setNewsletterEmail("");
    }, 600);
  };

  return (
    <footer className="relative bg-background border-t border-zinc-900 pt-20 pb-28 md:pb-12 overflow-hidden">
      {/* Visual background element */}
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10 grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start mb-16">
        
        {/* Column 1: Branding */}
        <div className="md:col-span-4 space-y-5">
          <Link href="#" className="flex items-center space-x-1 font-bold text-2xl tracking-tighter">
            <span className="text-white">{logoText}</span>
            <span className="text-primary">{logoHighlight}</span>
          </Link>
          <p className="text-text-secondary text-xs leading-relaxed max-w-sm">
            Experience premium strength facilities, results-driven coaching, and an elite community designed to command your absolute biological limits.
          </p>
          {/* Social Icons */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-zinc-950 border border-zinc-900 hover:border-primary text-zinc-400 hover:text-white rounded-full flex items-center justify-center transition-all duration-300"
              aria-label="Instagram Link"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-zinc-950 border border-zinc-900 hover:border-primary text-zinc-400 hover:text-white rounded-full flex items-center justify-center transition-all duration-300"
              aria-label="Twitter Link"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 bg-zinc-950 border border-zinc-900 hover:border-primary text-zinc-400 hover:text-white rounded-full flex items-center justify-center transition-all duration-300"
              aria-label="Linkedin Link"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-3.5 h-3.5">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                <rect x="2" y="9" width="4" height="12" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div className="md:col-span-2 space-y-4">
          <h4 className="text-white text-xs font-bold uppercase tracking-wider">Quick Navigation</h4>
          <ul className="space-y-2.5 text-xs text-text-secondary">
            <li><Link href="#programs" className="hover:text-white transition-colors uppercase tracking-wide">Our Programs</Link></li>
            <li><Link href="#facilities" className="hover:text-white transition-colors uppercase tracking-wide">Facilities</Link></li>
            <li><Link href="#pricing" className="hover:text-white transition-colors uppercase tracking-wide">Memberships</Link></li>
            <li><Link href="#trainers" className="hover:text-white transition-colors uppercase tracking-wide">Meet Coaches</Link></li>
            <li><Link href="#reviews" className="hover:text-white transition-colors uppercase tracking-wide">Member Reviews</Link></li>
          </ul>
        </div>

        {/* Column 3: Contact Details */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-white text-xs font-bold uppercase tracking-wider">{name} Headquarters</h4>
          <ul className="space-y-3 text-xs text-text-secondary leading-relaxed">
            <li className="flex gap-2.5">
              <MapPin size={14} className="text-primary flex-shrink-0 mt-0.5" />
              <span>{address}</span>
            </li>
            <li className="flex gap-2.5">
              <Phone size={14} className="text-primary flex-shrink-0 mt-0.5" />
              <a href={`tel:${phone.replace(/\s+/g, "")}`} className="hover:text-white transition-colors">{phone}</a>
            </li>
            <li className="flex gap-2.5">
              <Mail size={14} className="text-primary flex-shrink-0 mt-0.5" />
              <a href={`mailto:${email}`} className="hover:text-white transition-colors">{email}</a>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter */}
        <div className="md:col-span-3 space-y-4">
          <h4 className="text-white text-xs font-bold uppercase tracking-wider">{name} Newsletter</h4>
          <p className="text-text-secondary text-xs leading-relaxed">
            Subscribe to lock in weekly functional fitness tutorials, lifestyle habits, and local event listings.
          </p>

          {isSubscribed ? (
            <div className="flex items-center gap-2 text-success text-xs font-bold">
              <CheckCircle size={14} />
              <span>Successfully Subscribed!</span>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="relative flex items-center mt-3">
              <input
                type="email"
                required
                placeholder="Enter email address"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full bg-zinc-950 border border-zinc-900 focus:border-primary text-white text-xs rounded-full pl-5 pr-12 py-3.5 focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="absolute right-1 w-9 h-9 bg-primary hover:bg-red-700 text-white rounded-full flex items-center justify-center transition-colors shadow-md"
                aria-label="Subscribe"
              >
                <Send size={12} />
              </button>
            </form>
          )}
        </div>

      </div>

      {/* Bottom Copyright */}
      <div className="max-w-7xl mx-auto px-6 md:px-8 pt-8 border-t border-zinc-900/60 flex flex-col md:flex-row items-center justify-between gap-4 text-zinc-650 text-[10px] uppercase font-bold tracking-widest font-mono">
        <div>
          © {new Date().getFullYear()} {name.toUpperCase()}. ALL RIGHTS RESERVED.
        </div>
        <div className="flex gap-6">
          <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
        </div>
      </div>
    </footer>
  );
}
