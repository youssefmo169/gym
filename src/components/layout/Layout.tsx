import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Users, 
  UserCheck, 
  CreditCard, 
  Package, 
  Dumbbell, 
  Utensils, 
  Settings, 
  LogOut,
  ChevronRight,
  Menu,
  X,
  Bell
} from "lucide-react";
import { auth } from "../../lib/firebase";
import { cn } from "../../lib/utils";
import { motion, AnimatePresence } from "motion/react";

interface LayoutProps {
  children: React.ReactNode;
  user: any;
  role: string | null;
}

import ThemeToggle from "../ThemeToggle";

export default function Layout({ children, user, role }: LayoutProps) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const menuItems = [
    { icon: LayoutDashboard, label: "Dashboard", path: "/", roles: ["OWNER", "MANAGER", "RECEPTIONIST", "TRAINER", "ACCOUNTANT", "MEMBER"] },
    { icon: Users, label: "Members", path: "/members", roles: ["OWNER", "MANAGER", "RECEPTIONIST"] },
    { icon: UserCheck, label: "Attendance", path: "/attendance", roles: ["OWNER", "MANAGER", "RECEPTIONIST", "TRAINER"] },
    { icon: CreditCard, label: "Payments", path: "/payments", roles: ["OWNER", "MANAGER", "ACCOUNTANT", "RECEPTIONIST"] },
    { icon: Package, label: "Inventory & POS", path: "/inventory", roles: ["OWNER", "MANAGER", "RECEPTIONIST"] },
    { icon: Dumbbell, label: "Workouts", path: "/workouts", roles: ["OWNER", "MANAGER", "TRAINER", "MEMBER"] },
    { icon: Utensils, label: "Nutrition", path: "/nutrition", roles: ["OWNER", "MANAGER", "TRAINER", "MEMBER"] },
    { icon: Settings, label: "Settings", path: "/settings", roles: ["OWNER", "MANAGER", "RECEPTIONIST", "TRAINER", "ACCOUNTANT", "MEMBER"] },
  ];

  const filteredMenu = menuItems.filter(item => !role || item.roles.includes(role));

  const handleLogout = () => auth.signOut();

  return (
    <div className="flex h-screen frosted-bg text-[var(--text-primary)] transition-colors duration-300 overflow-hidden">
      {/* Desktop Sidebar */}
      <aside 
        className={cn(
          "hidden md:flex flex-col border-r border-[#D4AF37]/10 transition-all duration-300 glass-panel",
          collapsed ? "w-20" : "w-64"
        )}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="w-8 h-8 bg-gold rounded flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(212,175,55,0.3)]">
            <Dumbbell className="w-5 h-5 text-luxury-black" />
          </div>
          {!collapsed && (
            <span className="font-bold text-xl serif tracking-tight">AURA <span className="gold-text">ERP</span></span>
          )}
        </div>

        <nav className="flex-1 px-3 mt-4 space-y-1 overflow-y-auto">
          {filteredMenu.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "flex items-center gap-3 px-3 py-3 rounded-lg transition-all group",
                  active 
                    ? "bg-gold/10 text-gold" 
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-white/5"
                )}
              >
                <item.icon className={cn("w-5 h-5 shrink-0", active ? "text-gold" : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]")} />
                {!collapsed && <span className="text-sm font-medium">{item.label}</span>}
                {active && !collapsed && <motion.div layoutId="sidebar-active" className="ml-auto w-1 h-4 bg-gold rounded-full" />}
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-[var(--border-primary)]">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-3 w-full text-[var(--text-secondary)] hover:text-red-400 transition-colors uppercase text-[10px] tracking-widest font-bold"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            {!collapsed && <span>Sign Out</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col relative overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b border-[var(--border-primary)] flex items-center justify-between px-6 bg-[var(--card-bg)] backdrop-blur-xl z-20">
          <button 
            className="md:hidden text-[var(--text-primary)]"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="hidden md:flex items-center gap-4">
             <button 
               onClick={() => setCollapsed(!collapsed)}
               className="p-2 hover:bg-white/5 rounded-lg text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-all"
             >
               <ChevronRight className={cn("w-5 h-5 transition-transform", collapsed ? "" : "rotate-180")} />
             </button>
             <h2 className="text-sm font-medium text-[var(--text-secondary)]">
               {menuItems.find(i => i.path === location.pathname)?.label || "Dashboard"}
             </h2>
          </div>

          <div className="flex items-center gap-4">
            <ThemeToggle />
            <button className="p-2 hover:bg-white/5 rounded-full text-[var(--text-secondary)] hover:text-[var(--text-primary)] relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-accent-red rounded-full border border-[var(--bg-primary)]" />
            </button>
            <div className="h-8 w-px bg-[var(--border-primary)] mx-2" />
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-bold text-[var(--text-primary)] uppercase tracking-tighter">{user?.displayName}</p>
                <p className="text-[10px] text-gold font-bold uppercase tracking-wider">{role}</p>
              </div>
              <img 
                src={user?.photoURL || `https://api.dicebear.com/7.x/initials/svg?seed=${user?.displayName}`} 
                alt="Avatar" 
                className="w-9 h-9 rounded-full border border-gold/30 p-0.5"
              />
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 relative">
           <AnimatePresence mode="wait">
             <motion.div
               key={location.pathname}
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -10 }}
               transition={{ duration: 0.2 }}
               className="h-full"
             >
               {children}
             </motion.div>
           </AnimatePresence>
        </div>
      </main>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 md:hidden"
            />
            <motion.div 
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              className="fixed inset-y-0 left-0 w-3/4 max-w-sm bg-[#0a0a0a] z-[60] p-6 flex flex-col md:hidden"
            >
              <div className="flex items-center justify-between mb-10">
                <span className="font-bold text-xl serif">AURA <span className="gold-text">ERP</span></span>
                <button onClick={() => setMobileMenuOpen(false)}><X className="w-6 h-6" /></button>
              </div>
              <nav className="flex-1 space-y-2">
                {filteredMenu.map((item) => {
                  const active = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setMobileMenuOpen(false)}
                      className={cn(
                        "flex items-center gap-4 px-4 py-4 rounded-xl",
                        active ? "bg-gold text-luxury-black font-bold" : "text-white/60"
                      )}
                    >
                      <item.icon className="w-6 h-6" />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
