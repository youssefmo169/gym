import { useState } from "react";
import { 
  Package, 
  ShoppingCart, 
  Search, 
  Plus, 
  AlertCircle, 
  BarChart3, 
  Tags,
  Scan,
  RefreshCcw,
  ArrowRight
} from "lucide-react";
import { motion } from "motion/react";
import { cn, formatCurrency } from "../lib/utils";

const inventoryData = [
  { id: "1", name: "Whey Protein Isolate - Vanilla", category: "Supplements", price: 65, stock: 12, sku: "WHEY-VN-001" },
  { id: "2", name: "Pre-Workout Explosion", category: "Supplements", price: 45, stock: 3, sku: "PRE-RED-002" },
  { id: "3", name: "Aura Performance Belt", category: "Gear", price: 35, stock: 25, sku: "BELT-BL-010" },
  { id: "4", name: "BCAA Recovery Drink", category: "Supplements", price: 28, stock: 42, sku: "BCAA-BL-005" },
  { id: "5", name: "Lifting Straps (Pair)", category: "Gear", price: 15, stock: 50, sku: "STRAP-020" },
];

export default function Inventory() {
  const [activeTab, setActiveTab] = useState<'inventory' | 'pos'>('inventory');
  const [cart, setCart] = useState<any[]>([]);

  return (
    <div className="space-y-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold serif tracking-tight uppercase">Logistics & <span className="gold-text">POS</span></h1>
          <p className="text-white/40 text-xs tracking-[0.2em] uppercase font-bold mt-1">Retail management & Inventory control</p>
        </div>
        
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10 shrink-0">
          <button 
            onClick={() => setActiveTab('inventory')}
            className={cn(
              "px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all",
              activeTab === 'inventory' ? "bg-gold text-black shadow-lg" : "text-white/40 hover:text-white"
            )}
          >
            Inventory
          </button>
          <button 
            onClick={() => setActiveTab('pos')}
            className={cn(
              "px-6 py-2 rounded-lg text-xs font-bold uppercase tracking-widest transition-all",
              activeTab === 'pos' ? "bg-gold text-black shadow-lg" : "text-white/40 hover:text-white"
            )}
          >
            Point of Sale
          </button>
        </div>
      </div>

      {activeTab === 'inventory' ? (
        <div className="space-y-8">
           {/* Inventory Stats */}
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="luxury-card border-none bg-gradient-to-br from-gold/20 to-transparent">
                 <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-gold text-black rounded-xl">
                       <Package className="w-5 h-5" />
                    </div>
                    <div>
                       <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Total SKUs</p>
                       <h3 className="text-2xl font-bold serif">142 Items</h3>
                    </div>
                 </div>
                 <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                    <div className="w-3/4 h-full bg-gold" />
                 </div>
                 <p className="text-[9px] text-white/40 mt-2">75% of storage capacity utilized</p>
              </div>

              <div className="luxury-card border-none bg-gradient-to-br from-accent-red/20 to-transparent">
                 <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-accent-red text-white rounded-xl">
                       <AlertCircle className="w-5 h-5" />
                    </div>
                    <div>
                       <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Stock Alerts</p>
                       <h3 className="text-2xl font-bold serif font-mono text-accent-red">08 CRITICAL</h3>
                    </div>
                 </div>
                 <button className="w-full py-2 bg-accent-red/10 border border-accent-red/20 rounded-lg text-[9px] font-bold uppercase tracking-widest text-accent-red hover:bg-accent-red hover:text-white transition-all">
                    Generate Restock Order
                 </button>
              </div>

              <div className="luxury-card">
                 <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-white/10 text-white rounded-xl">
                       <BarChart3 className="w-5 h-5" />
                    </div>
                    <div>
                       <p className="text-[10px] font-bold uppercase tracking-widest text-white/60">Monthly Sales</p>
                       <h3 className="text-2xl font-bold serif">{formatCurrency(8420)}</h3>
                    </div>
                 </div>
                 <div className="flex justify-between text-[10px] uppercase font-bold text-green-400">
                    <span>+12.5% vs Prev Month</span>
                    <ArrowRight className="w-3 h-3" />
                 </div>
              </div>
           </div>

           {/* Inventory Table */}
           <div className="luxury-card overflow-hidden">
              <div className="p-6 border-b border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-4">
                 <h3 className="text-xl font-bold serif uppercase tracking-tighter">Stock <span className="gold-text">Registry</span></h3>
                 <div className="flex items-center gap-3">
                    <div className="relative">
                       <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                       <input type="text" placeholder="Search by SKU or Name..." className="bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-xs outline-none focus:border-gold/30" />
                    </div>
                    <button className="gold-button flex items-center gap-2 !py-2 !px-4 text-xs">
                       <Plus className="w-4 h-4" /> Add Item
                    </button>
                 </div>
              </div>
              
              <div className="overflow-x-auto">
                 <table className="w-full text-left">
                    <thead>
                       <tr className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30 border-b border-white/5">
                          <th className="py-6 px-6">Product Information</th>
                          <th className="py-6 px-6">Category</th>
                          <th className="py-6 px-6">Price</th>
                          <th className="py-6 px-6">Stock Status</th>
                          <th className="py-6 px-6 text-right">Actions</th>
                       </tr>
                    </thead>
                    <tbody>
                       {inventoryData.map((item) => (
                         <tr key={item.id} className="border-b border-white/5 hover:bg-white/[0.01] transition-all group">
                            <td className="py-4 px-6">
                               <div className="flex items-center gap-4">
                                  <div className="w-10 h-10 rounded bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-gold/30">
                                     <Tags className="w-5 h-5 text-gold/50" />
                                  </div>
                                  <div>
                                     <p className="text-sm font-bold">{item.name}</p>
                                     <p className="text-[10px] font-mono text-white/30 uppercase tracking-tighter">SKU: {item.sku}</p>
                                  </div>
                               </div>
                            </td>
                            <td className="py-4 px-6">
                               <span className="text-[10px] font-bold uppercase tracking-widest text-white/50">{item.category}</span>
                            </td>
                            <td className="py-4 px-6 font-bold text-sm">{formatCurrency(item.price)}</td>
                            <td className="py-4 px-6">
                               <div className="flex items-center gap-3">
                                  <div className="flex-1 w-24 bg-white/5 h-1.5 rounded-full overflow-hidden">
                                     <div 
                                        className={cn("h-full", item.stock < 5 ? "bg-accent-red" : "bg-green-500")} 
                                        style={{ width: `${Math.min(item.stock * 2, 100)}%` }} 
                                     />
                                  </div>
                                  <span className={cn("text-[10px] font-bold", item.stock < 5 ? "text-accent-red" : "text-white/60")}>
                                     {item.stock} in stock
                                  </span>
                               </div>
                            </td>
                            <td className="py-4 px-6 text-right">
                               <button className="p-2 border border-white/10 rounded-lg text-white/30 hover:text-white hover:bg-white/5 transition-all">
                                  <RefreshCcw className="w-4 h-4" />
                               </button>
                            </td>
                         </tr>
                       ))}
                    </tbody>
                 </table>
              </div>
           </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
           {/* Product Catalog */}
           <div className="lg:col-span-2 space-y-6">
              <div className="flex items-center gap-4">
                 <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
                    <input type="text" placeholder="Scan Barcode or Search Product..." className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-4 outline-none focus:border-gold/50" />
                 </div>
                 <button className="p-4 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all">
                    <Scan className="w-6 h-6 text-gold" />
                 </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                 {inventoryData.map(item => (
                   <motion.div 
                     key={item.id}
                     whileHover={{ y: -4 }}
                     className="luxury-card bg-[#0e0e0e] border-white/5 hover:border-gold/30 cursor-pointer transition-all p-4 flex flex-col justify-between h-48"
                     onClick={() => setCart([...cart, item])}
                   >
                      <div>
                         <span className="text-[8px] font-black uppercase tracking-[0.2em] px-2 py-0.5 rounded bg-gold text-black mb-2 inline-block">
                           {item.category}
                         </span>
                         <h4 className="font-bold text-sm leading-tight mt-1">{item.name}</h4>
                         <p className="text-[10px] text-white/40 mt-1 uppercase font-bold tracking-widest">{item.stock} Available</p>
                      </div>
                      <div className="flex items-center justify-between mt-auto">
                         <span className="text-lg font-bold serif">{formatCurrency(item.price)}</span>
                         <div className="w-8 h-8 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold transition-colors">
                            <Plus className="w-4 h-4 text-gold group-hover:text-black" />
                         </div>
                      </div>
                   </motion.div>
                 ))}
              </div>
           </div>

           {/* Checkout Sidebar */}
           <div className="lg:col-span-1">
              <div className="luxury-card h-full flex flex-col p-0 overflow-hidden sticky top-24">
                 <div className="p-6 border-b border-white/5 bg-white/[0.02] flex items-center justify-between">
                    <h3 className="font-bold serif text-lg flex items-center gap-2">
                       <ShoppingCart className="w-5 h-5 text-gold" /> Checkout
                    </h3>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-gold/10 text-gold font-bold uppercase tracking-widest">{cart.length} Items</span>
                 </div>
                 
                 <div className="flex-1 overflow-y-auto p-6 space-y-4 min-h-[300px]">
                    {cart.length === 0 ? (
                       <div className="h-full flex flex-col items-center justify-center opacity-20 py-20">
                          <ShoppingCart className="w-12 h-12 mb-4" />
                          <p className="text-[10px] uppercase font-bold tracking-[0.2em]">Cart is empty</p>
                       </div>
                    ) : cart.map((item, i) => (
                       <div key={`${item.id}-${i}`} className="flex items-center justify-between border-b border-white/5 pb-4">
                          <div className="flex-1 min-w-0 mr-4">
                             <h5 className="font-bold text-xs truncate">{item.name}</h5>
                             <p className="text-[10px] text-white/40">1 x {formatCurrency(item.price)}</p>
                          </div>
                          <span className="text-xs font-bold">{formatCurrency(item.price)}</span>
                       </div>
                    ))}
                 </div>
                 
                 <div className="p-6 bg-white/[0.04] border-t border-white/5 space-y-4">
                    <div className="space-y-1">
                       <div className="flex justify-between text-xs text-white/40">
                          <span>Subtotal</span>
                          <span>{formatCurrency(cart.reduce((acc, curr) => acc + curr.price, 0))}</span>
                       </div>
                       <div className="flex justify-between text-xs text-white/40">
                          <span>Tax (0.00%)</span>
                          <span>$0.00</span>
                       </div>
                       <div className="flex justify-between text-lg font-bold serif pt-2 text-gold">
                          <span>Total</span>
                          <span>{formatCurrency(cart.reduce((acc, curr) => acc + curr.price, 0))}</span>
                       </div>
                    </div>
                    
                    <button className="w-full gold-button !py-4 rounded-xl flex items-center justify-center gap-2 text-sm shadow-[0_0_30px_rgba(212,175,55,0.1)]">
                       Process Payment <ArrowRight className="w-4 h-4" />
                    </button>
                    <button 
                       onClick={() => setCart([])}
                       className="w-full py-2 text-[10px] uppercase font-bold tracking-widest text-white/20 hover:text-accent-red transition-colors"
                    >
                       Clear Transaction
                    </button>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
}
