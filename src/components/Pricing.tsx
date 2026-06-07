"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, X, ShieldAlert } from "lucide-react";
import { motion } from "framer-motion";
import { gymConfig } from "@/config/gymConfig";

export default function Pricing() {
  const { title, subtitle, plans, featuresComparison } = gymConfig.pricing;
  const [selectedComparePlan, setSelectedComparePlan] = useState<'basic' | 'pro' | 'elite'>('pro');

  return (
    <section id="pricing" className="relative py-24 bg-surface overflow-hidden border-t border-zinc-900/60">
      {/* Visual highlights */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest">
            {title}
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
            MEMBERSHIP PACKAGES
          </h2>
          <p className="mt-4 text-text-secondary text-base md:text-lg">
            {subtitle}
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch mb-20">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`relative rounded-3xl p-8 flex flex-col justify-between border ${
                plan.popular
                  ? "bg-zinc-950 border-primary shadow-xl shadow-red-650/10 scale-100 lg:scale-[1.02] z-10"
                  : "bg-card border-zinc-850 hover:border-zinc-800"
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 right-8 -translate-y-1/2 bg-primary text-white text-[10px] font-extrabold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-md">
                  Most Popular
                </div>
              )}

              <div>
                {/* Plan Header */}
                <span className={`text-[10px] font-extrabold uppercase tracking-widest ${
                  plan.popular ? "text-primary" : "text-text-secondary"
                }`}>
                  {plan.name}
                </span>

                <div className="mt-4 flex items-baseline text-white">
                  <span className="text-4xl md:text-5xl font-extrabold tracking-tight">₹</span>
                  <span className="text-5xl md:text-6xl font-extrabold tracking-tight">{plan.price}</span>
                  <span className="ml-1 text-sm font-semibold text-text-secondary">/{plan.period}</span>
                </div>

                <p className="mt-4 text-text-secondary text-xs leading-relaxed font-medium">
                  {plan.description}
                </p>

                {/* Features List */}
                <ul className="mt-8 space-y-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-5 h-5 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mt-0.5">
                        <Check size={12} strokeWidth={2.5} />
                      </div>
                      <span className="text-zinc-300 text-xs font-semibold leading-normal">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Plan Action CTA */}
              <div className="mt-10">
                <Link
                  href="#contact"
                  className={`w-full text-center uppercase tracking-wider text-xs font-bold py-4 rounded-full transition-all duration-300 block ${
                    plan.popular
                      ? "bg-primary hover:bg-red-700 text-white shadow-lg hover:shadow-red-650/20"
                      : "bg-zinc-900 hover:bg-zinc-850 border border-zinc-800 text-white"
                  }`}
                >
                  Select Plan
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Features Comparison Header */}
        <div className="text-center mb-10 max-w-xl mx-auto">
          <h3 className="text-lg font-bold text-white uppercase tracking-wider">Compare All Features</h3>
          <p className="text-xs text-text-secondary mt-2">Find the specific program structures designed for your athletic tier.</p>
        </div>

        {/* Features Comparison - Mobile Tab Switcher */}
        <div className="md:hidden flex bg-zinc-900 border border-zinc-800 p-1 rounded-full w-full mb-6">
          <button
            onClick={() => setSelectedComparePlan('basic')}
            className={`flex-1 text-center py-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all duration-300 ${
              selectedComparePlan === 'basic' ? "bg-primary text-white shadow-lg" : "text-text-secondary"
            }`}
          >
            {plans[0].name}
          </button>
          <button
            onClick={() => setSelectedComparePlan('pro')}
            className={`flex-1 text-center py-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all duration-300 ${
              selectedComparePlan === 'pro' ? "bg-primary text-white shadow-lg" : "text-text-secondary"
            }`}
          >
            {plans[1].name}
          </button>
          <button
            onClick={() => setSelectedComparePlan('elite')}
            className={`flex-1 text-center py-2.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all duration-300 ${
              selectedComparePlan === 'elite' ? "bg-primary text-white shadow-lg" : "text-text-secondary"
            }`}
          >
            {plans[2].name}
          </button>
        </div>

        {/* Features Comparison - Mobile Checklist (Zero horizontal scrolling) */}
        <div className="md:hidden bg-card border border-zinc-850 rounded-3xl p-6 divide-y divide-zinc-900/40">
          {featuresComparison.map((row, idx) => {
            const value = row[selectedComparePlan];
            return (
              <div key={idx} className="flex justify-between items-center py-4 first:pt-0 last:pb-0">
                <span className="text-xs font-bold text-white uppercase tracking-wide pr-4">
                  {row.feature}
                </span>
                <div className="text-xs font-semibold flex-shrink-0">
                  {typeof value === "boolean" ? (
                    value ? (
                      <div className="w-5 h-5 rounded-full bg-success/10 border border-success/20 flex items-center justify-center text-success">
                        <Check size={12} strokeWidth={2.5} />
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-700">
                        <X size={12} strokeWidth={2.5} />
                      </div>
                    )
                  ) : (
                    <span className={selectedComparePlan === 'pro' ? "text-primary font-bold" : "text-zinc-350"}>
                      {value}
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Features Comparison Table (Desktop Viewport Only) */}
        <div className="hidden md:block overflow-x-auto bg-card border border-zinc-850 rounded-3xl">
          <table className="w-full min-w-[640px] text-left border-collapse">
            <thead>
              <tr className="border-b border-zinc-900 bg-zinc-950/60 font-semibold text-xs tracking-wider text-white uppercase">
                <th className="p-6">Feature</th>
                <th className="p-6 text-center">{plans[0].name}</th>
                <th className="p-6 text-center text-primary">{plans[1].name}</th>
                <th className="p-6 text-center">{plans[2].name}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-900/40 text-xs text-zinc-300">
              {featuresComparison.map((row, idx) => (
                <tr key={idx} className="hover:bg-zinc-950/30 transition-colors">
                  <td className="p-6 font-bold text-white uppercase tracking-wide">{row.feature}</td>
                  
                  {/* Basic Access Value */}
                  <td className="p-6 text-center font-semibold">
                    {typeof row.basic === "boolean" ? (
                      row.basic ? (
                        <Check size={16} className="text-success mx-auto" />
                      ) : (
                        <X size={16} className="text-zinc-700 mx-auto" />
                      )
                    ) : (
                      <span className="text-zinc-400">{row.basic}</span>
                    )}
                  </td>

                  {/* Pro Access Value */}
                  <td className="p-6 text-center font-bold text-primary">
                    {typeof row.pro === "boolean" ? (
                      row.pro ? (
                        <Check size={16} className="text-primary mx-auto" />
                      ) : (
                        <X size={16} className="text-zinc-700 mx-auto" />
                      )
                    ) : (
                      <span>{row.pro}</span>
                    )}
                  </td>

                  {/* Elite Access Value */}
                  <td className="p-6 text-center font-semibold">
                    {typeof row.elite === "boolean" ? (
                      row.elite ? (
                        <Check size={16} className="text-success mx-auto" />
                      ) : (
                        <X size={16} className="text-zinc-700 mx-auto" />
                      )
                    ) : (
                      <span className="text-white">{row.elite}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
}
