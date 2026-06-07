"use client";

import React, { useState, useEffect } from "react";
import { Activity, Info } from "lucide-react";
import { motion } from "framer-motion";

export default function BmiCalculator() {
  const [unit, setUnit] = useState<"metric" | "imperial">("metric");
  
  // Metric state
  const [heightCm, setHeightCm] = useState(175);
  const [weightKg, setWeightKg] = useState(70);

  // Imperial state
  const [heightFt, setHeightFt] = useState(5);
  const [heightIn, setHeightIn] = useState(9);
  const [weightLbs, setWeightLbs] = useState(150);

  const [bmi, setBmi] = useState<number>(22.9);
  const [category, setCategory] = useState<string>("Normal");
  const [colorClass, setColorClass] = useState<string>("text-success");
  const [gaugePercent, setGaugePercent] = useState<number>(45);

  useEffect(() => {
    let calculatedBmi = 0;

    if (unit === "metric") {
      const heightInMeters = heightCm / 100;
      if (heightInMeters > 0) {
        calculatedBmi = weightKg / (heightInMeters * heightInMeters);
      }
    } else {
      const totalInches = (heightFt * 12) + heightIn;
      if (totalInches > 0) {
        calculatedBmi = (weightLbs / (totalInches * totalInches)) * 703;
      }
    }

    const finalBmi = parseFloat(calculatedBmi.toFixed(1));
    setBmi(finalBmi);

    // Categories
    if (finalBmi < 18.5) {
      setCategory("Underweight");
      setColorClass("text-sky-450");
      // Map <18.5 BMI to 0-25% on gauge
      setGaugePercent(Math.min(Math.max((finalBmi / 18.5) * 25, 5), 25));
    } else if (finalBmi >= 18.5 && finalBmi <= 24.9) {
      setCategory("Normal Weight");
      setColorClass("text-success");
      // Map 18.5-24.9 to 25-50% on gauge
      setGaugePercent(25 + ((finalBmi - 18.5) / 6.4) * 25);
    } else if (finalBmi >= 25 && finalBmi <= 29.9) {
      setCategory("Overweight");
      setColorClass("text-amber-500");
      // Map 25-29.9 to 50-75% on gauge
      setGaugePercent(50 + ((finalBmi - 25) / 4.9) * 25);
    } else {
      setCategory("Obese");
      setColorClass("text-primary");
      // Map >=30 to 75-100% on gauge
      setGaugePercent(Math.min(75 + ((finalBmi - 30) / 15) * 25, 95));
    }
  }, [unit, heightCm, weightKg, heightFt, heightIn, weightLbs]);

  const getAdviceText = () => {
    switch (category) {
      case "Underweight":
        return "Focus on structured strength training and a caloric surplus rich in proteins and complex carbohydrates to build lean muscle density safely.";
      case "Normal Weight":
        return "Superb biological conditioning. Maintain your metabolic efficiency by cycling hypertrophy and functional conditioning phases.";
      case "Overweight":
        return "Combine resistance training with metabolic conditioning (HIIT) and a minor caloric deficit to stimulate fat loss while preserving muscle tissue.";
      case "Obese":
        return "Begin with lower-impact strength movements and a structured high-protein diet plan. Our coaches specialize in safe, joint-friendly programs.";
      default:
        return "";
    }
  };

  return (
    <section id="bmi-calculator" className="relative py-24 bg-surface overflow-hidden border-t border-zinc-900/60">
      <div className="max-w-7xl mx-auto px-6 md:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-primary font-bold text-xs uppercase tracking-widest">
            HEALTH METRICS
          </span>
          <h2 className="mt-3 text-3xl md:text-5xl font-extrabold tracking-tight text-white uppercase">
            CALCULATE YOUR BMI
          </h2>
          <p className="mt-4 text-text-secondary text-base md:text-lg">
            Understand your current body composition baseline to customize your training plan.
          </p>
        </div>

        {/* Calculator Layout */}
        <div className="max-w-4xl mx-auto bg-card border border-zinc-850 p-8 md:p-12 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: Form Controls */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Unit Switcher */}
            <div className="flex bg-zinc-900 border border-zinc-800 p-1 rounded-full w-fit">
              <button
                onClick={() => setUnit("metric")}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  unit === "metric"
                    ? "bg-primary text-white"
                    : "text-text-secondary hover:text-white"
                }`}
              >
                Metric (KG/CM)
              </button>
              <button
                onClick={() => setUnit("imperial")}
                className={`px-6 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  unit === "imperial"
                    ? "bg-primary text-white"
                    : "text-text-secondary hover:text-white"
                }`}
              >
                Imperial (LBS/FT)
              </button>
            </div>

            {/* Inputs Container */}
            <div className="space-y-6 pt-4">
              
              {unit === "metric" ? (
                <>
                  {/* Height (CM) */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <label htmlFor="height-cm" className="text-white text-xs font-bold uppercase tracking-wider">Height</label>
                      <span className="text-primary font-bold font-mono text-sm">{heightCm} cm</span>
                    </div>
                    <input
                      id="height-cm"
                      type="range"
                      min="100"
                      max="220"
                      value={heightCm}
                      onChange={(e) => setHeightCm(Number(e.target.value))}
                      className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>

                  {/* Weight (KG) */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <label htmlFor="weight-kg" className="text-white text-xs font-bold uppercase tracking-wider">Weight</label>
                      <span className="text-primary font-bold font-mono text-sm">{weightKg} kg</span>
                    </div>
                    <input
                      id="weight-kg"
                      type="range"
                      min="30"
                      max="160"
                      value={weightKg}
                      onChange={(e) => setWeightKg(Number(e.target.value))}
                      className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                </>
              ) : (
                <>
                  {/* Height (FT & IN) */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <label htmlFor="height-ft" className="text-white text-xs font-bold uppercase tracking-wider">Height (Feet)</label>
                        <span className="text-primary font-bold font-mono text-sm">{heightFt} ft</span>
                      </div>
                      <input
                        id="height-ft"
                        type="range"
                        min="3"
                        max="8"
                        value={heightFt}
                        onChange={(e) => setHeightFt(Number(e.target.value))}
                        className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-primary"
                      />
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <label htmlFor="height-in" className="text-white text-xs font-bold uppercase tracking-wider">Height (Inches)</label>
                        <span className="text-primary font-bold font-mono text-sm">{heightIn} in</span>
                      </div>
                      <input
                        id="height-in"
                        type="range"
                        min="0"
                        max="11"
                        value={heightIn}
                        onChange={(e) => setHeightIn(Number(e.target.value))}
                        className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-primary"
                      />
                    </div>
                  </div>

                  {/* Weight (LBS) */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <label htmlFor="weight-lbs" className="text-white text-xs font-bold uppercase tracking-wider">Weight</label>
                      <span className="text-primary font-bold font-mono text-sm">{weightLbs} lbs</span>
                    </div>
                    <input
                      id="weight-lbs"
                      type="range"
                      min="70"
                      max="350"
                      value={weightLbs}
                      onChange={(e) => setWeightLbs(Number(e.target.value))}
                      className="w-full h-1 bg-zinc-900 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                  </div>
                </>
              )}

            </div>

          </div>

          {/* Right Column: Output Results Display */}
          <div className="lg:col-span-5 flex flex-col justify-center bg-zinc-950 border border-zinc-900 p-8 rounded-2xl relative overflow-hidden">
            
            {/* Grid graphic background */}
            <div className="absolute inset-0 bg-grid-white/[0.01] pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center text-center">
              
              <div className="w-12 h-12 bg-primary/10 border border-primary/20 text-primary flex items-center justify-center rounded-2xl mb-4">
                <Activity size={20} />
              </div>

              <span className="text-text-secondary text-[10px] font-extrabold uppercase tracking-widest">Your Current BMI</span>
              
              <span className="text-5xl md:text-6xl font-black text-white mt-2 font-mono tracking-tighter">
                {bmi}
              </span>

              <span className={`text-base font-extrabold uppercase tracking-wider mt-2 ${colorClass}`}>
                {category}
              </span>

              {/* Gauge Meter */}
              <div className="w-full bg-zinc-900 h-1.5 rounded-full mt-6 overflow-hidden relative border border-zinc-850">
                {/* Colored segments markers absolute */}
                <div className="absolute top-0 bottom-0 left-0 w-[25%] bg-sky-400 opacity-20" />
                <div className="absolute top-0 bottom-0 left-[25%] w-[25%] bg-success opacity-20" />
                <div className="absolute top-0 bottom-0 left-[50%] w-[25%] bg-amber-500 opacity-20" />
                <div className="absolute top-0 bottom-0 left-[75%] w-[25%] bg-primary opacity-20" />
                
                {/* Dynamic colored slider line */}
                <motion.div
                  className="h-full bg-primary relative rounded-full"
                  animate={{ width: `${gaugePercent}%` }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md border-2 border-primary" />
                </motion.div>
              </div>

              {/* Info advice box */}
              <div className="mt-6 flex gap-3 p-4 bg-zinc-900 border border-zinc-850 rounded-xl text-left">
                <Info size={16} className="text-primary flex-shrink-0 mt-0.5" />
                <p className="text-zinc-350 text-xs leading-normal">
                  {getAdviceText()}
                </p>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
