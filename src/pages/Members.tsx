import { useState, useEffect } from "react";
import { 
  collection, 
  query, 
  getDocs, 
  addDoc,
  doc,
  updateDoc,
  deleteDoc,
  orderBy,
  where,
  limit
} from "firebase/firestore";
import { db } from "../lib/firebase";
import { 
  Search, 
  UserPlus, 
  MoreVertical, 
  Filter, 
  Download,
  CreditCard,
  History,
  Shield,
  Trash2,
  X
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "../lib/utils";

interface Member {
  id: string;
  displayName: string;
  email: string;
  phone: string;
  role: string;
  subscriptionStatus: string;
  photoURL: string;
}

export default function Members() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    setLoading(true);
    try {
      const q = query(
        collection(db, "users"), 
        where("role", "==", "MEMBER"),
        orderBy("createdAt", "desc"),
        limit(20)
      );
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Member));
      setMembers(data);
    } catch (error) {
      console.error("Fetch Error:", error);
    } finally {
      setLoading(false);
    }
  };

  const filteredMembers = members.filter(m => 
    m.displayName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold serif tracking-tight uppercase">Member <span className="gold-text">Registry</span></h1>
          <p className="text-[var(--text-secondary)] text-xs tracking-[0.2em] uppercase font-bold mt-1">Total active members: {members.length}</p>
        </div>
        
        <div className="flex items-center gap-2">
           <button className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all">
             <Download className="w-5 h-5 text-white/60" />
           </button>
           <button 
             onClick={() => setIsAddModalOpen(true)}
             className="gold-button flex items-center gap-2"
           >
             <UserPlus className="w-5 h-5" />
             <span className="hidden sm:inline">Add New Member</span>
           </button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="luxury-card p-4 flex flex-col md:flex-row gap-4">
         <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
            <input 
              type="text" 
              placeholder="Search members by name, email or phone..."
              className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 outline-none focus:border-gold/50 transition-all text-sm"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
         </div>
         <button className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all text-sm font-bold uppercase tracking-widest text-white/60">
           <Filter className="w-4 h-4" />
           Filters
         </button>
      </div>

      {/* Members Grid/Table */}
      <div className="luxury-card overflow-x-auto p-0">
         <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[var(--border-primary)]">
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-secondary)]">Member Details</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-secondary)]">Status</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-secondary)]">Subscription</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-secondary)]">Contact</th>
                <th className="p-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[var(--text-secondary)]"></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={5} className="p-20 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="w-8 h-8 border-2 border-gold/30 border-t-gold rounded-full animate-spin" />
                      <span className="text-xs gold-text animate-pulse font-bold tracking-widest uppercase">Loading Registry...</span>
                    </div>
                  </td>
                </tr>
              ) : filteredMembers.length === 0 ? (
                <tr>
                  <td colSpan={5} className="p-20 text-center text-white/20 uppercase tracking-widest font-bold">No members found</td>
                </tr>
              ) : filteredMembers.map((member) => (
                <tr key={member.id} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
                  <td className="p-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full border-2 border-white/5 group-hover:border-gold/30 overflow-hidden transition-all">
                        <img src={member.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${member.id}`} alt="" />
                      </div>
                      <div>
                        <p className="font-bold text-sm tracking-tight">{member.displayName}</p>
                        <p className="text-[10px] text-[var(--text-secondary)] font-mono uppercase tracking-tighter">ID: {member.id.substring(0, 8)}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-6">
                    <span className={cn(
                      "text-[9px] px-2.5 py-1 rounded-full font-bold uppercase tracking-widest border",
                      member.subscriptionStatus === 'ACTIVE' 
                        ? "bg-green-500/5 text-green-400 border-green-500/20" 
                        : "bg-red-500/5 text-red-400 border-red-500/20"
                    )}>
                      Active
                    </span>
                  </td>
                  <td className="p-6">
                    <div>
                      <p className="text-xs font-bold text-[var(--text-primary)] opacity-80">Monthly VIP</p>
                      <p className="text-[10px] text-[var(--text-secondary)] uppercase tracking-widest">Renews in 12 days</p>
                    </div>
                  </td>
                  <td className="p-6">
                    <div>
                      <p className="text-xs text-[var(--text-secondary)]">{member.email}</p>
                      <p className="text-[10px] text-[var(--text-secondary)] opacity-70">{member.phone || "No phone"}</p>
                    </div>
                  </td>
                  <td className="p-6 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-all">
                       <button className="p-2 hover:bg-white/10 rounded-lg text-white/40 hover:text-gold" title="Quick Payment">
                         <CreditCard className="w-4 h-4" />
                       </button>
                       <button className="p-2 hover:bg-white/10 rounded-lg text-white/40 hover:text-white" title="Attendance History">
                         <History className="w-4 h-4" />
                       </button>
                       <button className="p-2 hover:bg-white/10 rounded-lg text-white/40 hover:text-white" title="Edit Permissions">
                         <Shield className="w-4 h-4" />
                       </button>
                       <div className="w-px h-4 bg-white/10 mx-1" />
                       <button className="p-2 hover:bg-red-500/20 rounded-lg text-white/40 hover:text-red-400">
                         <Trash2 className="w-4 h-4" />
                       </button>
                    </div>
                    <button className="p-2 md:hidden">
                      <MoreVertical className="w-4 h-4 text-white/40" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
         </table>
      </div>

      {/* Add Member Modal (Partial Implementation for UI feel) */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setIsAddModalOpen(false)}
               className="absolute inset-0 bg-black/90 backdrop-blur-md"
             />
             <motion.div
               initial={{ opacity: 0, scale: 0.9, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 20 }}
               className="relative luxury-card w-full max-w-2xl overflow-hidden"
             >
                <div className="flex items-center justify-between p-6 border-b border-white/5">
                   <h2 className="text-2xl font-bold serif tracking-tight">Register <span className="gold-text">New Member</span></h2>
                   <button onClick={() => setIsAddModalOpen(false)} className="p-2 hover:bg-white/5 rounded-full"><X className="w-6 h-6" /></button>
                </div>
                
                <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="space-y-2">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Full Name</label>
                     <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-gold/50" placeholder="John Doe" />
                   </div>
                   <div className="space-y-2">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Email Address</label>
                     <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-gold/50" placeholder="john@example.com" />
                   </div>
                   <div className="space-y-2">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Select Plan</label>
                     <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-gold/50 cursor-pointer">
                        <option>Monthly Standard - $49</option>
                        <option>Monthly VIP - $89</option>
                        <option>Annual Elite - $899</option>
                     </select>
                   </div>
                   <div className="space-y-2">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-white/40">Quick PIN</label>
                     <input type="password" maxLength={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-gold/50" placeholder="...." />
                   </div>
                </div>

                <div className="p-6 bg-white/[0.02] border-t border-white/5 flex justify-end gap-4">
                   <button onClick={() => setIsAddModalOpen(false)} className="px-6 py-2 text-sm font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors">Cancel</button>
                   <button className="gold-button">Complete Registration</button>
                </div>
             </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
