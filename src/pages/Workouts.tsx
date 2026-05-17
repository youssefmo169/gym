import { useState } from "react";
import { 
  Sparkles, 
  Dumbbell, 
  Plus, 
  ChevronRight, 
  Play, 
  Clock, 
  Flame,
  Search,
  BrainCircuit,
  Loader2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

const exerciseLibrary = [
  { id: "1", name: "Barbell Bench Press", category: "Chest", reps: "8-12", sets: 4, intensity: "High" },
  { id: "2", name: "Dumbbell Lateral Raise", category: "Shoulders", reps: "12-15", sets: 3, intensity: "Medium" },
  { id: "3", name: "Back Squat", category: "Legs", reps: "6-10", sets: 5, intensity: "Extreme" },
  { id: "4", name: "Pull-Ups", category: "Back", reps: "Until Failure", sets: 3, intensity: "High" },
  { id: "5", name: "Romanian Deadlift", category: "Legs/Lower Back", reps: "10-12", sets: 4, intensity: "High" },
];

export default function Workouts() {
  const [loadingAI, setLoadingAI] = useState(false);
  const [aiPlan, setAiPlan] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<'library' | 'my-plans'>('my-plans');

  const generateAIWorkflow = async () => {
    setLoadingAI(true);
    try {
      const res = await fetch("/api/ai/recommendations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          memberData: { level: "Intermediate", target: "Muscle Build", days: 4 },
          goal: "Intense Hypertrophy"
        })
      });
      const data = await res.json();
      setAiPlan(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingAI(false);
    }
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold serif tracking-tight uppercase">Training <span className="gold-text">Protocols</span></h1>
          <p className="text-white/40 text-xs tracking-[0.2em] uppercase font-bold mt-1">Exercise library & performance tracking</p>
        </div>
        
        <div className="flex items-center gap-2">
           <button 
             onClick={generateAIWorkflow}
             disabled={loadingAI}
             className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-gold/20 to-accent-red/20 border border-gold/30 rounded-xl hover:border-gold/60 transition-all font-bold uppercase tracking-widest text-xs disabled:opacity-50"
           >
             {loadingAI ? <Loader2 className="w-4 h-4 animate-spin text-gold" /> : <Sparkles className="w-4 h-4 text-gold" />}
             AI Smart Recommender
           </button>
           <button className="gold-button flex items-center gap-2">
             <Plus className="w-4 h-4" />
             Create New Template
           </button>
        </div>
      </div>

      <AnimatePresence>
        {aiPlan && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="luxury-card border-gold/40 bg-gradient-to-br from-[#121212] to-luxury-black relative">
               <button 
                 onClick={() => setAiPlan(null)}
                 className="absolute top-4 right-4 text-white/20 hover:text-white"
               >
                 Close
               </button>
               <div className="flex items-start gap-6">
                  <div className="p-4 bg-gold/10 rounded-2xl">
                     <BrainCircuit className="w-10 h-10 text-gold" />
                  </div>
                  <div className="flex-1">
                     <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded bg-gold text-[8px] font-black uppercase text-black">Aura Intelligence</span>
                        <h3 className="text-xl font-bold serif">{aiPlan.title || "Personalized Routine"}</h3>
                     </div>
                     <p className="text-sm text-white/60 mb-4">{aiPlan.focus || "Based on your current metrics and metabolic profile."}</p>
                     
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {(aiPlan.plan || []).map((item: any, i: number) => (
                          <div key={i} className="p-3 bg-white/5 rounded-lg border border-white/5 text-xs text-white/80">
                             {typeof item === 'string' ? item : `${item.exercise}: ${item.sets}x${item.reps}`}
                          </div>
                        ))}
                     </div>
                  </div>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Exercise List */}
         <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
               <div className="flex gap-4">
                  <button onClick={() => setActiveTab('my-plans')} className={cn("text-xs font-bold uppercase tracking-[0.2em] transition-all", activeTab === 'my-plans' ? "gold-text" : "text-white/30")}>My Assignments</button>
                  <button onClick={() => setActiveTab('library')} className={cn("text-xs font-bold uppercase tracking-[0.2em] transition-all", activeTab === 'library' ? "gold-text" : "text-white/30")}>Global Library</button>
               </div>
               <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3 h-3 text-white/30" />
                  <input type="text" placeholder="Filter library..." className="bg-white/5 border border-white/10 rounded-lg pl-8 pr-4 py-1.5 text-[10px] outline-none" />
               </div>
            </div>

            <div className="space-y-4">
               {exerciseLibrary.map((ex, i) => (
                 <motion.div 
                   key={ex.id}
                   initial={{ opacity: 0, x: -10 }}
                   animate={{ opacity: 1, x: 0 }}
                   transition={{ delay: i * 0.05 }}
                   className="luxury-card !p-4 flex items-center justify-between group hover:border-gold/30 cursor-pointer"
                 >
                    <div className="flex items-center gap-4">
                       <div className="w-12 h-12 bg-white/5 rounded-xl border border-white/5 flex items-center justify-center font-bold text-lg text-white/20 group-hover:text-gold transition-all">
                          {i + 1}
                       </div>
                       <div>
                          <h4 className="font-bold text-sm tracking-tight">{ex.name}</h4>
                          <div className="flex items-center gap-3 mt-1">
                             <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-white/30">
                                <Clock className="w-3 h-3" /> {ex.sets} Sets
                             </div>
                             <div className="w-1 h-1 bg-white/10 rounded-full" />
                             <div className="flex items-center gap-1 text-[10px] uppercase font-bold text-white/30">
                                <Flame className="w-3 h-3" /> {ex.intensity} Intensity
                             </div>
                          </div>
                       </div>
                    </div>
                    <button className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center hover:bg-white/5 transition-all">
                       <Play className="w-3 h-3 text-gold" />
                    </button>
                 </motion.div>
               ))}
            </div>
         </div>

         {/* Training Performance Sidebar */}
         <div className="lg:col-span-1 space-y-6">
            <div className="luxury-card">
               <h3 className="text-lg font-bold serif mb-6">Performance Trend</h3>
               <div className="space-y-6">
                  <div>
                     <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest text-white/40 mb-2">
                        <span>Strength Progression</span>
                        <span className="text-gold">+12%</span>
                     </div>
                     <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-gold w-[72%]" />
                     </div>
                  </div>

                  <div>
                     <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest text-white/40 mb-2">
                        <span>Consistency Rate</span>
                        <span className="text-green-400">95%</span>
                     </div>
                     <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-green-500 w-[95%]" />
                     </div>
                  </div>

                  <div>
                     <div className="flex justify-between text-[10px] uppercase font-bold tracking-widest text-white/40 mb-2">
                        <span>Cardio Stamina</span>
                        <span className="text-blue-400">+5%</span>
                     </div>
                     <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 w-[45%]" />
                     </div>
                  </div>
               </div>

               <button className="w-full mt-10 py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold uppercase tracking-widest transition-all">
                  Deep Analytics Report
               </button>
            </div>

            <div className="luxury-card bg-[#111] border-none text-center py-10">
               <div className="w-20 h-20 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-gold/20">
                  <Dumbbell className="w-8 h-8 text-gold" />
               </div>
               <h4 className="text-xl font-bold serif mb-2 uppercase">Ready for session?</h4>
               <p className="text-xs text-white/40 px-6 mb-8 uppercase tracking-widest leading-loose">Track your progress live during the workout to sync metrics with Aura Cloud.</p>
               <button className="px-8 py-3 bg-gold text-black rounded-lg font-black uppercase text-[10px] tracking-widest shadow-2xl shadow-gold/20">
                  Start Training Session
               </button>
            </div>
         </div>
      </div>
    </div>
  );
}
