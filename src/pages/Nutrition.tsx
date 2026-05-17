import { useState } from "react";
import { 
  Utensils, 
  Leaf, 
  Activity, 
  Calculator, 
  Coffee, 
  Moon,
  Sun,
  PieChart as PieIcon,
  Plus
} from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

const mealPlanData = [
  { time: "08:00 AM", meal: "Power Breakfast", calories: 650, macros: { p: 40, c: 70, f: 15 }, icon: Sun },
  { time: "11:30 AM", meal: "Mid-Day Snack", calories: 250, macros: { p: 20, c: 10, f: 12 }, icon: Coffee },
  { time: "02:00 PM", meal: "Performance Lunch", calories: 850, macros: { p: 60, c: 90, f: 20 }, icon: Utensils },
  { time: "07:30 PM", meal: "Recovery Dinner", calories: 550, macros: { p: 45, c: 30, f: 18 }, icon: Moon },
];

export default function Nutrition() {
  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold serif tracking-tight uppercase">Metabolic <span className="gold-text">Programming</span></h1>
          <p className="text-white/40 text-xs tracking-[0.2em] uppercase font-bold mt-1">Diet planning & Macro-nutrient optimization</p>
        </div>
        
        <div className="flex items-center gap-2">
           <button className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all font-bold uppercase tracking-widest text-xs">
             <Calculator className="w-4 h-4" />
             Calorie Calculator
           </button>
           <button className="gold-button flex items-center gap-2">
             <Leaf className="w-4 h-4" />
             New Diet Plan
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Nutrition Stats */}
         <div className="lg:col-span-1 space-y-6">
            <div className="luxury-card">
               <h3 className="text-lg font-bold serif mb-6">Daily Target</h3>
               <div className="flex items-center justify-center mb-8">
                  <div className="relative w-48 h-48">
                     <svg className="w-full h-full transform -rotate-90">
                        <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white/5" />
                        <circle cx="96" cy="96" r="88" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray={552} strokeDashoffset={552 * (1 - 0.72)} className="text-gold" />
                     </svg>
                     <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-4xl font-bold serif">2,450</span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">Kcal Target</span>
                     </div>
                  </div>
               </div>

               <div className="grid grid-cols-3 gap-4 border-t border-white/5 pt-6">
                  <div className="text-center">
                     <p className="text-xl font-bold text-blue-400">185g</p>
                     <p className="text-[9px] uppercase font-bold text-white/30 tracking-widest">Protein</p>
                  </div>
                  <div className="text-center">
                     <p className="text-xl font-bold text-gold">210g</p>
                     <p className="text-[9px] uppercase font-bold text-white/30 tracking-widest">Carbs</p>
                  </div>
                  <div className="text-center">
                     <p className="text-xl font-bold text-accent-red">65g</p>
                     <p className="text-[9px] uppercase font-bold text-white/30 tracking-widest">Fats</p>
                  </div>
               </div>
            </div>

            <div className="luxury-card">
               <h3 className="text-lg font-bold serif mb-4">Biometrics</h3>
               <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                     <div className="flex items-center gap-3">
                        <Activity className="w-4 h-4 text-gold" />
                        <span className="text-xs font-bold uppercase tracking-widest text-white/60">Current BMI</span>
                     </div>
                     <span className="text-sm font-bold">24.2</span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl">
                     <div className="flex items-center gap-3">
                        <PieIcon className="w-4 h-4 text-green-400" />
                        <span className="text-xs font-bold uppercase tracking-widest text-white/60">Body Fat %</span>
                     </div>
                     <span className="text-sm font-bold">14.5%</span>
                  </div>
               </div>
            </div>
         </div>

         {/* Meal Plan List */}
         <div className="lg:col-span-2 space-y-6">
            <div className="luxury-card h-full">
               <div className="flex items-center justify-between mb-8">
                  <div>
                     <h3 className="text-xl font-bold serif">Today's <span className="gold-text">Schedule</span></h3>
                     <p className="text-white/40 text-xs uppercase tracking-widest mt-1">Timed meal delivery & prep instructions</p>
                  </div>
               </div>

               <div className="space-y-4">
                  {mealPlanData.map((meal, i) => (
                    <motion.div 
                      key={meal.time}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="p-6 rounded-2xl border border-white/5 bg-white/[0.01] hover:border-gold/30 transition-all group"
                    >
                       <div className="flex items-start justify-between">
                          <div className="flex gap-4">
                             <div className="w-12 h-12 rounded-xl bg-gold/5 flex items-center justify-center group-hover:bg-gold/20 transition-all border border-gold/10">
                                <meal.icon className="w-6 h-6 text-gold" />
                             </div>
                             <div>
                                <p className="text-[10px] font-mono text-white/30 uppercase mb-1">{meal.time}</p>
                                <h4 className="text-lg font-bold serif tracking-tight">{meal.meal}</h4>
                                <p className="text-xs text-white/40 mt-1 uppercase tracking-widest flex items-center gap-2">
                                   <Flame className="w-3 h-3" /> {meal.calories} kcal
                                </p>
                             </div>
                          </div>
                          
                          <div className="flex gap-4">
                             <div className="text-right">
                                <p className="text-xs font-bold text-white/80">{meal.macros.p}g P</p>
                                <p className="text-[9px] text-white/30 font-bold uppercase">Prot</p>
                             </div>
                             <div className="text-right">
                                <p className="text-xs font-bold text-white/80">{meal.macros.c}g C</p>
                                <p className="text-[9px] text-white/30 font-bold uppercase">Carb</p>
                             </div>
                          </div>
                       </div>
                    </motion.div>
                  ))}
               </div>

               <button className="w-full mt-8 py-4 border-2 border-dashed border-white/10 rounded-2xl text-[10px] uppercase font-bold tracking-[0.2em] text-white/30 hover:text-gold hover:border-gold/30 transition-all flex items-center justify-center gap-2">
                  <Plus className="w-4 h-4" /> Add custom meal log
               </button>
            </div>
         </div>
      </div>
    </div>
  );
}

import { Flame } from "lucide-react";
