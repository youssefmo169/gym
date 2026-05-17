import { 
  Settings as SettingsIcon, 
  User, 
  MapPin, 
  Bell, 
  Shield, 
  Smartphone,
  Globe,
  Palette,
  Key,
  HelpCircle,
  Database,
  Cloud
} from "lucide-react";
import { cn } from "../lib/utils";

export default function Settings() {
  const settingsSections = [
    {
      title: "Organization",
      items: [
        { icon: MapPin, label: "Branches & Locations", desc: "Manage multi-branch settings", roles: ["OWNER"] },
        { icon: User, label: "Staff Management", desc: "Permissions and role assignments", roles: ["OWNER", "MANAGER"] },
        { icon: Shield, label: "Audit Logs", desc: "Track all administrative actions", roles: ["OWNER"] },
      ]
    },
    {
      title: "System Preferences",
      items: [
        { icon: Palette, label: "Gym Branding", desc: "Logo, colors and theme customization", roles: ["OWNER", "MANAGER"] },
        { icon: Smartphone, label: "Mobile App Config", desc: "Push notifications and app behavior", roles: ["OWNER", "MANAGER"] },
        { icon: Globe, label: "Language & Localization", desc: "English, Arabic & Currency settings", roles: ["OWNER", "MANAGER"] },
      ]
    },
    {
      title: "Data & Security",
      items: [
        { icon: Database, label: "Backup & Restore", desc: "Cloud and local data synchronization", roles: ["OWNER"] },
        { icon: Key, label: "Authentication Rules", desc: "2FA and password requirements", roles: ["OWNER", "MANAGER"] },
        { icon: Cloud, label: "Integration APIs", desc: "Stripe, WhatsApp & SMS gateway", roles: ["OWNER"] },
      ]
    }
  ];

  return (
    <div className="space-y-8 pb-10 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold serif tracking-tight uppercase">System <span className="gold-text">Configuration</span></h1>
        <p className="text-white/40 text-xs tracking-[0.2em] uppercase font-bold mt-1">Enterprise management console</p>
      </div>

      <div className="space-y-12">
         {settingsSections.map((section) => (
           <div key={section.title} className="space-y-6">
              <h2 className="text-[10px] uppercase font-bold tracking-[0.3em] text-gold pl-2 border-l border-gold">{section.title}</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 {section.items.map((item) => (
                   <div 
                    key={item.label}
                    className="luxury-card !p-5 group hover:border-gold/30 cursor-pointer transition-all flex items-start gap-4"
                   >
                      <div className="p-3 bg-white/5 rounded-xl group-hover:bg-gold/10 transition-all">
                         <item.icon className="w-5 h-5 text-white/40 group-hover:text-gold" />
                      </div>
                      <div>
                         <h4 className="text-sm font-bold text-white group-hover:text-white/100">{item.label}</h4>
                         <p className="text-[10px] text-white/40 mt-1 uppercase tracking-widest font-medium italic">{item.desc}</p>
                      </div>
                   </div>
                 ))}
              </div>
           </div>
         ))}
      </div>

      <div className="pt-10 border-t border-white/5 flex items-center justify-between">
         <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
               <HelpCircle className="w-5 h-5 text-white/20" />
            </div>
            <div>
               <p className="text-xs font-bold">Cloud Support v2.4.1</p>
               <p className="text-[10px] text-white/30 uppercase tracking-widest">Enterprise License Active</p>
            </div>
         </div>
         <button className="px-6 py-2 bg-white/5 border border-white/10 rounded-lg text-[10px] font-bold uppercase tracking-widest hover:bg-white/10 transition-all">
            Contact Engineering
         </button>
      </div>
    </div>
  );
}
