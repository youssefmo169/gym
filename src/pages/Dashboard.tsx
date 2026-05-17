import { useState, useEffect } from "react";
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  Calendar,
  ArrowUpRight,
  UserPlus,
  Clock,
  Dumbbell
} from "lucide-react";
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell
} from "recharts";
import { motion } from "motion/react";
import { cn } from "../lib/utils";

const data = [
  { name: 'Mon', revenue: 4000, members: 2400 },
  { name: 'Tue', revenue: 3000, members: 1398 },
  { name: 'Wed', revenue: 2000, members: 9800 },
  { name: 'Thu', revenue: 2780, members: 3908 },
  { name: 'Fri', revenue: 1890, members: 4800 },
  { name: 'Sat', revenue: 2390, members: 3800 },
  { name: 'Sun', revenue: 3490, members: 4300 },
];

const attendanceData = [
  { time: '6am', count: 45 },
  { time: '9am', count: 82 },
  { time: '12pm', count: 65 },
  { time: '3pm', count: 32 },
  { time: '6pm', count: 120 },
  { time: '9pm', count: 95 },
  { time: '12am', count: 15 },
];

interface DashboardProps {
  user: any;
  role: string | null;
}

export default function Dashboard({ user, role }: DashboardProps) {
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting("Good Morning");
    else if (hour < 18) setGreeting("Good Afternoon");
    else setGreeting("Good Evening");
  }, []);

  const stats = [
    { label: "Total Members", value: "2,482", change: "+12%", icon: Users, color: "text-blue-400" },
    { label: "Active Revenue", value: "$42.5k", change: "+8.2%", icon: DollarSign, color: "text-green-400" },
    { label: "New Signups", value: "142", change: "+24%", icon: UserPlus, color: "text-gold" },
    { label: "Peak Attendance", value: "128", change: "-2%", icon: TrendingUp, color: "text-purple-400" },
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <section>
        <h1 className="text-3xl md:text-5xl font-bold serif tracking-tighter">
          {greeting}, <span className="gold-text">{user?.displayName?.split(' ')[0]}</span>.
        </h1>
        <p className="text-[var(--text-secondary)] mt-2 text-sm uppercase tracking-[0.2em] font-medium">BRANCH: LONDON CENTRAL — {role}</p>
      </section>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <motion.div 
            key={stat.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="luxury-card group hover:border-gold/50 transition-all cursor-pointer relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <stat.icon className="w-16 h-16" />
            </div>
            
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-2 rounded-lg bg-white/5", stat.color)}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className={cn("text-xs font-bold px-2 py-1 rounded bg-white/5", 
                stat.change.startsWith('+') ? "text-green-400" : "text-red-400"
              )}>
                {stat.change}
              </span>
            </div>
            
            <p className="text-[var(--text-secondary)] text-xs font-bold uppercase tracking-widest">{stat.label}</p>
            <h3 className="text-3xl font-bold mt-1 serif">{stat.value}</h3>
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 luxury-card flex flex-col h-[450px]">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-xl font-bold serif">Revenue Growth</h3>
              <p className="text-[var(--text-secondary)] text-xs uppercase tracking-widest mt-1">Monthly performance overview</p>
            </div>
            <select className="bg-white/5 border border-white/10 rounded px-3 py-1 text-xs outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          
          <div className="flex-1 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#ffffff40" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <YAxis 
                  stroke="#ffffff40" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                  tickFormatter={(val) => `$${val}`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                  itemStyle={{ color: '#D4AF37' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#D4AF37" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorRev)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="luxury-card flex flex-col h-[450px]">
            <header className="mb-8">
              <h3 className="text-xl font-bold serif">Peak Activity</h3>
              <p className="text-[var(--text-secondary)] text-xs uppercase tracking-widest mt-1">Attendance by hour</p>
            </header>
          
          <div className="flex-1 w-full">
             <ResponsiveContainer width="100%" height="100%">
               <BarChart data={attendanceData}>
                 <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                   {attendanceData.map((entry, index) => (
                     <Cell key={`cell-${index}`} fill={index === 4 ? '#D4AF37' : 'rgba(255,255,255,0.1)'} strokeWidth={2} />
                   ))}
                 </Bar>
                 <XAxis 
                  dataKey="time" 
                  stroke="#ffffff40" 
                  fontSize={10} 
                  tickLine={false} 
                  axisLine={false}
                />
                <Tooltip 
                  cursor={{fill: 'rgba(255,255,255,0.05)'}}
                  contentStyle={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px' }}
                />
               </BarChart>
             </ResponsiveContainer>
          </div>

          <div className="mt-6 flex items-center justify-between text-xs text-[var(--text-secondary)] border-t border-[var(--border-primary)] pt-4">
             <div className="flex items-center gap-2">
               <Clock className="w-4 h-4 text-gold" />
               <span className="font-bold">Next Peak: 6:00 PM</span>
             </div>
             <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Recent Activity Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pb-10">
         <div className="luxury-card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold serif">Recent Check-ins</h3>
              <button className="text-xs gold-text font-bold uppercase tracking-widest">View All</button>
            </div>
            <div className="space-y-4">
               {[1, 2, 3, 4].map(i => (
                 <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-white/5 hover:border-white/10 transition-colors">
                   <div className="flex items-center gap-3">
                     <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 overflow-hidden">
                       <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=member${i}`} alt="" />
                     </div>
                     <div>
                       <p className="font-bold text-sm">Member Name {i}</p>
                       <p className="text-[10px] text-white/40 uppercase tracking-widest">Standard Plan • 5 mins ago</p>
                     </div>
                   </div>
                   <div className="text-right">
                     <span className="text-[10px] px-2 py-0.5 rounded bg-green-500/10 text-green-400 font-bold uppercase">Active</span>
                   </div>
                 </div>
               ))}
            </div>
         </div>

         <div className="luxury-card">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold serif">Upcoming Renewals</h3>
              <button className="text-xs gold-text font-bold uppercase tracking-widest">View All</button>
            </div>
            <div className="space-y-4">
               {[1, 2, 3, 4].map(i => (
                 <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-white/5 hover:border-white/10 transition-colors">
                   <div className="flex items-center gap-3">
                     <div className="w-8 h-8 rounded shrink-0 bg-gold/10 flex items-center justify-center">
                       <Calendar className="w-4 h-4 text-gold" />
                     </div>
                     <div>
                       <p className="font-bold text-sm">Member {i}</p>
                       <p className="text-[10px] text-white/40 uppercase tracking-widest">Expires in {i} days</p>
                     </div>
                   </div>
                   <button className="px-3 py-1 bg-white/5 hover:bg-gold hover:text-black rounded text-[10px] font-bold uppercase tracking-widest transition-all">
                     Renew
                   </button>
                 </div>
               ))}
            </div>
         </div>
      </div>
    </div>
  );
}
