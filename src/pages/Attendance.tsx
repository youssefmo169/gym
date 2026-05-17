import { useState, useEffect } from "react";
import { 
  collection, 
  query, 
  getDocs, 
  addDoc,
  orderBy,
  limit,
  where,
  Timestamp
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { 
  Search, 
  UserCheck, 
  Clock, 
  MapPin, 
  BarChart3,
  QrCode,
  Scan,
  AlertTriangle
} from "lucide-react";
import { motion } from "motion/react";
import { cn } from "../lib/utils";
import { format } from "date-fns";

export default function Attendance() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      const q = query(collection(db, "attendance"), orderBy("checkInTime", "desc"), limit(20));
      const snapshot = await getDocs(q);
      setLogs(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold serif tracking-tight uppercase">Reception <span className="gold-text">Desk</span></h1>
          <p className="text-white/40 text-xs tracking-[0.2em] uppercase font-bold mt-1">Daily Traffic Monitor — London Branch</p>
        </div>
        
        <div className="flex items-center gap-2">
           <button className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:border-gold/50 transition-all font-bold uppercase tracking-widest text-xs">
             <Scan className="w-4 h-4 text-gold" />
             Scan QR Code
           </button>
           <button className="gold-button flex items-center gap-2">
             <UserCheck className="w-4 h-4" />
             Manual Entry
           </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Quick Check-in Panel */}
        <div className="lg:col-span-1 space-y-6">
           <div className="luxury-card border-gold/20">
              <h3 className="text-lg font-bold mb-4 serif flex items-center gap-2">
                <Search className="w-5 h-5 text-gold" />
                Quick Check-in
              </h3>
              <div className="relative mb-6">
                <input 
                  type="text" 
                  placeholder="Enter Name or ID..."
                  className="w-full bg-white/5 border border-white/10 rounded-xl pl-4 pr-12 py-4 outline-none focus:border-gold/50 transition-all text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-gold rounded-lg text-black hover:bg-gold-dark transition-colors shadow-lg shadow-gold/20">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3">
                 <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-2">Recently Searched</p>
                 {[1, 2, 3].map(i => (
                   <div key={i} className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10 hover:border-white/20 transition-all cursor-pointer group">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-white/10 border border-white/10 overflow-hidden">
                          <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=member${i + 10}`} alt="" />
                        </div>
                        <span className="text-sm font-medium group-hover:text-gold transition-colors">Member Name {i + 10}</span>
                      </div>
                      <UserCheck className="w-4 h-4 text-white/20 group-hover:text-gold" />
                   </div>
                 ))}
              </div>
           </div>

           <div className="luxury-card group">
              <div className="flex items-center justify-between mb-4">
                 <h3 className="text-lg font-bold serif">Branch Status</h3>
                 <div className="flex items-center gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-[10px] uppercase font-bold tracking-widest text-green-400">Open</span>
                 </div>
              </div>
              <div className="space-y-4">
                 <div className="flex items-center justify-between text-xs py-2 border-b border-white/5">
                    <span className="text-white/40 uppercase tracking-widest">Current Load</span>
                    <span className="font-bold">82 Persons</span>
                 </div>
                 <div className="flex items-center justify-between text-xs py-2 border-b border-white/5">
                    <span className="text-white/40 uppercase tracking-widest">Active Staff</span>
                    <span className="font-bold">12 On-Duty</span>
                 </div>
                 <div className="flex items-center justify-between text-xs py-2">
                    <span className="text-white/40 uppercase tracking-widest">Peak Hour</span>
                    <span className="font-bold gold-text">6:00 PM</span>
                 </div>
              </div>
           </div>
        </div>

        {/* Live Attendance Log */}
        <div className="lg:col-span-2 space-y-6">
           <div className="luxury-card h-full">
              <div className="flex items-center justify-between mb-8">
                 <div>
                    <h3 className="text-xl font-bold serif">Traffic Monitor</h3>
                    <p className="text-white/40 text-xs uppercase tracking-widest mt-1">Live entry and exit stream</p>
                 </div>
                 <div className="flex gap-2">
                    <button className="px-3 py-1 bg-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest">Today</button>
                    <button className="px-3 py-1 bg-transparent hover:bg-white/5 text-white/40 hover:text-white rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all">Yesterday</button>
                 </div>
              </div>

              <div className="space-y-4">
                 {loading ? (
                    <div className="py-20 flex flex-col items-center gap-4">
                       <Clock className="w-10 h-10 text-gold/30 animate-pulse" />
                       <p className="text-xs uppercase tracking-widest text-white/20">Syncing with server...</p>
                    </div>
                 ) : logs.length === 0 ? (
                    <div className="py-20 flex flex-col items-center gap-4 text-white/20">
                       <BarChart3 className="w-12 h-12" />
                       <p className="text-sm font-bold uppercase tracking-widest">No activity logged yet today</p>
                    </div>
                 ) : logs.map((log, i) => (
                    <motion.div 
                      key={log.id} 
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="group flex gap-4 p-4 rounded-xl border border-white/5 hover:border-gold/30 transition-all bg-white/[0.01]"
                    >
                       <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center shrink-0 border border-gold/20">
                          <Clock className="w-6 h-6 text-gold" />
                       </div>
                       
                       <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h4 className="font-bold text-sm truncate">Member ID: {log.memberId.substring(0, 8)}</h4>
                            <span className="text-[10px] font-mono text-white/40">
                              {format(new Date(log.checkInTime), "hh:mm:ss a")}
                            </span>
                          </div>
                          <div className="flex items-center gap-3 mt-1 text-[10px] uppercase tracking-widest font-bold">
                             <div className="flex items-center gap-1 text-green-400">
                                <MapPin className="w-3 h-3" />
                                Main Entry
                             </div>
                             <div className="w-1 h-1 bg-white/10 rounded-full" />
                             <span className="text-white/40">Branch ID: {log.branchId || "LON-01"}</span>
                          </div>
                       </div>
                       
                       <div className="flex flex-col items-end justify-center gap-1">
                          <span className="px-2 py-0.5 rounded bg-gold text-black text-[9px] font-black uppercase">Verified</span>
                       </div>
                    </motion.div>
                 ))}
                 
                 {/* Expired Member Alert Example */}
                 <div className="mt-8 pt-8 border-t border-white/10 space-y-4">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-accent-red flex items-center gap-2">
                       <AlertTriangle className="w-4 h-4" />
                       Action Required: Access Denied
                    </h4>
                    <div className="p-4 rounded-xl border border-accent-red/20 bg-accent-red/5 flex items-center justify-between">
                       <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full border border-accent-red/20 overflow-hidden grayscale">
                             <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=expired" alt="" />
                          </div>
                          <div>
                             <p className="text-sm font-bold">Robert Jackson</p>
                             <p className="text-[10px] text-accent-red uppercase tracking-widest">Subscription Expired 2 days ago</p>
                          </div>
                       </div>
                       <button className="px-4 py-2 bg-accent-red hover:bg-black hover:text-accent-red border border-accent-red transition-all text-[10px] font-bold uppercase tracking-widest rounded-lg">
                          Renew Plan
                       </button>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}

import { ChevronRight } from "lucide-react";
