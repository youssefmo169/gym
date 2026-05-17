import { useState, useEffect } from "react";
import { 
  DollarSign, 
  TrendingUp, 
  Download, 
  CreditCard, 
  ArrowUpRight, 
  ArrowDownRight,
  Filter,
  Search,
  FileText,
  Printer,
  ChevronRight
} from "lucide-react";
import { 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  Tooltip,
  PieChart,
  Pie,
  Cell
} from "recharts";
import { motion } from "motion/react";
import { formatCurrency, cn } from "../lib/utils";

const revenueData = [
  { month: "Jan", amount: 12500 },
  { month: "Feb", amount: 15800 },
  { month: "Mar", amount: 14200 },
  { month: "Apr", amount: 18900 },
  { month: "May", amount: 22400 },
  { month: "Jun", amount: 24100 },
];

const categoryData = [
  { name: "Membership", value: 65, color: "#D4AF37" },
  { name: "Personal Training", value: 20, color: "#8B0000" },
  { name: "Supplements", value: 10, color: "#4A4A4A" },
  { name: "Gear", value: 5, color: "#FFFFFF" },
];

export default function Payments() {
  const [loading, setLoading] = useState(false);

  const summaries = [
    { label: "Net Revenue", value: 42150.80, trend: "+14.2%", icon: DollarSign, isPositive: true },
    { label: "Pending Invoices", value: 1240.00, trend: "-5.1%", icon: FileText, isPositive: false },
    { label: "Average LTV", value: 642.50, trend: "+2.4%", icon: TrendingUp, isPositive: true },
    { label: "Active POS Profits", value: 8240.20, trend: "+22.1%", icon: CreditCard, isPositive: true },
  ];

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold serif tracking-tight uppercase">Financial <span className="gold-text">Intelligence</span></h1>
          <p className="text-white/40 text-xs tracking-[0.2em] uppercase font-bold mt-1">Fiscal Year 2026 — Quarter 2 Analysis</p>
        </div>
        
        <div className="flex items-center gap-2">
           <button className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all font-bold uppercase tracking-widest text-xs">
             <Printer className="w-4 h-4" />
             Print Reports
           </button>
           <button className="gold-button flex items-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.2)]">
             <Download className="w-4 h-4" />
             Export Excel
           </button>
        </div>
      </div>

      {/* Financial Summaries */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {summaries.map((item, i) => (
          <motion.div 
            key={item.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="luxury-card relative overflow-hidden"
          >
             <div className="flex items-center justify-between mb-4">
                <div className="p-2 rounded-lg bg-gold/5 text-gold">
                   <item.icon className="w-5 h-5" />
                </div>
                <div className={cn(
                  "flex items-center text-[10px] font-bold uppercase tracking-widest",
                  item.isPositive ? "text-green-400" : "text-red-400"
                )}>
                  {item.isPositive ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                  {item.trend}
                </div>
             </div>
             <p className="text-[10px] font-bold uppercase tracking-widest text-white/40">{item.label}</p>
             <h3 className="text-2xl font-bold mt-1 serif tracking-tight">{formatCurrency(item.value)}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
         {/* Revenue Timeline */}
         <div className="lg:col-span-2 luxury-card h-[400px] flex flex-col">
            <div className="flex items-center justify-between mb-8">
               <div>
                  <h3 className="text-xl font-bold serif">Revenue Stream</h3>
                  <p className="text-white/40 text-xs uppercase tracking-widest mt-1">Growth trend across current quarter</p>
               </div>
               <div className="flex bg-white/5 p-1 rounded-lg">
                  <button className="px-3 py-1 bg-gold text-black rounded-md text-[10px] font-bold uppercase tracking-widest">Monthly</button>
                  <button className="px-3 py-1 text-white/40 text-[10px] font-bold uppercase tracking-widest">Weekly</button>
               </div>
            </div>
            
            <div className="flex-1 w-full">
               <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueData}>
                     <XAxis 
                       dataKey="month" 
                       stroke="#ffffff20" 
                       fontSize={10} 
                       tickLine={false} 
                       axisLine={false} 
                     />
                     <YAxis 
                       stroke="#ffffff20" 
                       fontSize={10} 
                       tickLine={false} 
                       axisLine={false} 
                       tickFormatter={(v) => `$${v/1000}k`}
                     />
                     <Tooltip 
                        contentStyle={{ backgroundColor: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                        itemStyle={{ color: '#D4AF37' }}
                     />
                     <Line 
                       type="monotone" 
                       dataKey="amount" 
                       stroke="#D4AF37" 
                       strokeWidth={4} 
                       dot={{ fill: '#D4AF37', strokeWidth: 2, r: 4 }} 
                       activeDot={{ r: 6, strokeWidth: 2 }}
                     />
                  </LineChart>
               </ResponsiveContainer>
            </div>
         </div>

         {/* Revenue by Source */}
         <div className="luxury-card flex flex-col h-[400px]">
             <h3 className="text-lg font-bold serif mb-2">Source Allocation</h3>
             <p className="text-white/40 text-xs uppercase tracking-widest mb-6">Percentage of total income</p>
             
             <div className="flex-1 w-full flex items-center justify-center">
                <ResponsiveContainer width="100%" height="100%">
                   <PieChart>
                      <Pie
                        data={categoryData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {categoryData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip 
                        contentStyle={{ backgroundColor: '#111', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                      />
                   </PieChart>
                </ResponsiveContainer>
             </div>

             <div className="space-y-3 mt-6">
                {categoryData.map(cat => (
                  <div key={cat.name} className="flex items-center justify-between">
                     <div className="flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: cat.color }} />
                        <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">{cat.name}</span>
                     </div>
                     <span className="text-xs font-bold">{cat.value}%</span>
                  </div>
                ))}
             </div>
         </div>
      </div>

      {/* Transaction History */}
      <div className="luxury-card">
         <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <h3 className="text-xl font-bold serif">Ledger <span className="gold-text">History</span></h3>
            <div className="flex items-center gap-4">
               <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                  <input type="text" placeholder="Search invoices..." className="bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-xs outline-none focus:border-gold/30 w-64" />
               </div>
               <button className="p-2 border border-white/5 rounded-lg hover:bg-white/5">
                 <Filter className="w-4 h-4 text-white/40" />
               </button>
            </div>
         </div>

         <div className="overflow-x-auto">
            <table className="w-full text-left">
               <thead>
                  <tr className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 border-b border-white/5">
                     <th className="pb-4 px-4">Transaction ID</th>
                     <th className="pb-4 px-4">Entity / User</th>
                     <th className="pb-4 px-4">Type</th>
                     <th className="pb-4 px-4">Method</th>
                     <th className="pb-4 px-4">Amount</th>
                     <th className="pb-4 px-4">Status</th>
                     <th className="pb-4 px-4 text-right">Action</th>
                  </tr>
               </thead>
               <tbody>
                  {[1, 2, 3, 4, 5].map(i => (
                    <tr key={i} className="border-b border-white/5 hover:bg-white/[0.01] transition-all group">
                       <td className="py-4 px-4 text-[10px] font-mono text-white/40 group-hover:text-gold transition-colors">TXN-0921-X{i}</td>
                       <td className="py-4 px-4 italic serif text-sm">Customer Name {i}</td>
                       <td className="py-4 px-4 underline decoration-gold/30 underline-offset-4 text-[10px] uppercase font-bold tracking-widest">Membership</td>
                       <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                             <CreditCard className="w-3 h-3 text-white/40" />
                             <span className="text-[10px] font-bold uppercase tracking-widest text-white/60">Visa •• 4212</span>
                          </div>
                       </td>
                       <td className="py-4 px-4 font-bold text-sm">$49.00</td>
                       <td className="py-4 px-4">
                          <span className="px-2 py-0.5 rounded bg-green-500/10 text-green-400 text-[8px] font-black uppercase tracking-[0.2em]">Settled</span>
                       </td>
                       <td className="py-4 px-4 text-right">
                          <button className="p-2 hover:bg-white/10 rounded-lg text-white/20 hover:text-white transition-all">
                             <FileText className="w-4 h-4" />
                          </button>
                       </td>
                    </tr>
                  ))}
               </tbody>
            </table>
         </div>
      </div>
    </div>
  );
}
