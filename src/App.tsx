/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Building2, 
  Search, 
  Info, 
  Maximize2, 
  ChevronRight, 
  LayoutGrid, 
  Map as MapIcon,
  X,
  ArrowUpRight,
  Navigation,
  Scaling
} from 'lucide-react';
import { SHOPS, Shop } from './constants';
import { cn } from './lib/utils';

export default function App() {
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');

  const filteredShops = useMemo(() => {
    return SHOPS.filter(shop => 
      shop.id.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  return (
    <div className="flex flex-col h-screen bg-slate-50 overflow-hidden" id="app-root">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between z-30" id="main-header">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blueprint-blue flex items-center justify-center rounded-lg shadow-lg shadow-blue-900/20">
            <Building2 className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl text-slate-900">VORTEX 5</h1>
            <p className="text-xs text-slate-500 font-medium tracking-widest uppercase">Ground Floor Plan</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blueprint-blue transition-colors" />
            <input 
              type="text"
              placeholder="Search shops..."
              className="bg-slate-100 border-transparent focus:bg-white focus:border-blueprint-blue/30 focus:ring-4 focus:ring-blueprint-blue/10 rounded-full py-2 pl-10 pr-4 text-sm w-64 transition-all outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="search-input"
            />
          </div>
          
          <div className="flex bg-slate-100 p-1 rounded-lg border border-slate-200">
            <button 
              onClick={() => setViewMode('map')}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-2 transition-all",
                viewMode === 'map' ? "bg-white text-blueprint-blue shadow-sm" : "text-slate-500 hover:text-slate-700"
              )}
              id="mode-map"
            >
              <MapIcon className="w-3.5 h-3.5" />
              MAP
            </button>
            <button 
              onClick={() => setViewMode('list')}
              className={cn(
                "px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-2 transition-all",
                viewMode === 'list' ? "bg-white text-blueprint-blue shadow-sm" : "text-slate-500 hover:text-slate-700"
              )}
              id="mode-list"
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              LIST
            </button>
          </div>
        </div>
      </header>

      <main className="flex flex-1 overflow-hidden relative" id="main-content">
        {/* Sidebar Directory */}
        <aside className="w-80 bg-white border-r border-slate-200 flex flex-col z-20" id="sidebar">
          <div className="p-4 border-b border-slate-100">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Unit Directory</h2>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2 custom-scrollbar">
            {filteredShops.map((shop) => (
              <button
                key={shop.id}
                onClick={() => setSelectedShop(shop)}
                className={cn(
                  "w-full flex items-center justify-between p-3 rounded-xl border transition-all text-left group",
                  selectedShop?.id === shop.id 
                    ? "bg-blueprint-blue border-blueprint-blue text-white shadow-md shadow-blue-900/20" 
                    : "bg-white border-slate-100 hover:border-slate-300 text-slate-700 hover:bg-slate-50"
                )}
                id={`shop-btn-${shop.id}`}
              >
                <div className="flex items-center gap-3">
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center font-display text-xs font-bold",
                    selectedShop?.id === shop.id ? "bg-white/20" : "bg-slate-100 text-slate-500"
                  )}>
                    {shop.id.split('-').pop()}
                  </div>
                  <div>
                    <div className="font-bold text-sm flex items-center gap-2">
                      {shop.id}
                      {shop.financials && (
                        <span className="w-2 h-2 bg-green-500 rounded-full" />
                      )}
                    </div>
                    <div className={cn(
                      "text-[10px] font-medium tracking-wide uppercase",
                      selectedShop?.id === shop.id ? "text-blue-100" : "text-slate-400"
                    )}>
                      {shop.grossSize} SQ FT
                    </div>
                  </div>
                </div>
                <ChevronRight className={cn(
                  "w-4 h-4 transition-transform group-hover:translate-x-0.5",
                  selectedShop?.id === shop.id ? "text-white" : "text-slate-300"
                )} />
              </button>
            ))}
          </div>
        </aside>

        {/* Dynamic Display Area */}
        <section className="flex-1 relative overflow-auto bg-slate-100/50 p-8 flex items-center justify-center" id="display-area">
          <AnimatePresence mode="wait">
            {viewMode === 'map' ? (
              <motion.div
                key="map-view"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="relative bg-white p-12 rounded-2xl shadow-2xl border border-slate-200"
              >
                {/* SVG Map Representation */}
                <svg 
                  viewBox="0 0 1000 900" 
                  className="w-full h-auto max-w-4xl"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Outer boundaries/Passages */}
                  <rect x="25" y="200" width="950" height="500" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2" rx="8" />
                  
                  {/* Central Lobby Area */}
                  <rect x="520" y="300" width="105" height="300" fill="#f1f5f9" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 4" rx="4" />
                  <text x="572" y="380" textAnchor="middle" fontSize="12" className="fill-slate-400 font-bold tracking-widest uppercase">Lobby</text>
                  <rect x="540" y="320" width="65" height="40" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1" rx="2" />
                  <text x="572" y="345" textAnchor="middle" fontSize="10" className="fill-slate-500 font-bold uppercase">Lift</text>
                  
                  {/* Shops */}
                  {SHOPS.map((shop) => (
                    <g 
                      key={shop.id} 
                      className="cursor-pointer group" 
                      onClick={() => setSelectedShop(shop)}
                    >
                      <rect 
                        x={shop.coordinates.x} 
                        y={shop.coordinates.y} 
                        width={shop.coordinates.width} 
                        height={shop.coordinates.height} 
                        className={cn(
                          "transition-all duration-300",
                          selectedShop?.id === shop.id 
                            ? "fill-blueprint-blue stroke-blueprint-blue stroke-2" 
                            : shop.financials 
                              ? "fill-blue-50/50 stroke-amber-400 stroke-2"
                              : "fill-white hover:fill-blue-50 stroke-slate-200 hover:stroke-blueprint-blue"
                        )}
                        rx="2"
                      />
                      <text 
                        x={shop.coordinates.x + shop.coordinates.width / 2} 
                        y={shop.coordinates.y + shop.coordinates.height / 2} 
                        textAnchor="middle" 
                        fontSize="10" 
                        className={cn(
                          "font-display font-medium transition-colors pointer-events-none",
                          selectedShop?.id === shop.id ? "fill-white" : "fill-slate-500"
                        )}
                      >
                        {shop.id.split('-').pop()}
                      </text>
                      {shop.financials && (
                        <circle 
                          cx={shop.coordinates.x + shop.coordinates.width - 8} 
                          cy={shop.coordinates.y + 8} 
                          r="3" 
                          className="fill-green-500" 
                        />
                      )}
                    </g>
                  ))}

                  {/* Passages annotations */}
                  <text x="350" y="280" textAnchor="middle" fontSize="12" className="fill-slate-300 font-bold tracking-[0.2em] uppercase italic">Passage 5'-6" Wide</text>
                  <text x="350" y="625" textAnchor="middle" fontSize="12" className="fill-slate-300 font-bold tracking-[0.2em] uppercase italic">Passage 5'-6" Wide</text>
                  <text x="790" y="280" textAnchor="middle" fontSize="12" className="fill-slate-300 font-bold tracking-[0.2em] uppercase italic">Passage 5'-6" Wide</text>
                  <text x="790" y="625" textAnchor="middle" fontSize="12" className="fill-slate-300 font-bold tracking-[0.2em] uppercase italic">Passage 5'-6" Wide</text>
                </svg>

                <div className="absolute top-6 left-6 flex items-center gap-2 text-slate-400">
                  <Navigation className="w-4 h-4 rotate-45" />
                  <span className="text-xs font-bold tracking-widest uppercase">North Orientation</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="grid-view"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 pb-12"
              >
                {filteredShops.map((shop) => (
                  <button
                    key={shop.id}
                    onClick={() => setSelectedShop(shop)}
                    className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-blueprint-blue hover:shadow-xl hover:shadow-blue-900/5 transition-all text-left flex flex-col justify-between group"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="w-12 h-12 bg-slate-100 group-hover:bg-blue-50 rounded-xl flex items-center justify-center font-display text-lg font-bold text-slate-500 group-hover:text-blueprint-blue transition-colors">
                        {shop.id.split('-').pop()}
                      </div>
                      <div className="px-2 py-1 bg-slate-100 group-hover:bg-blue-50 rounded text-[10px] font-bold text-slate-500 group-hover:text-blueprint-blue tracking-tighter uppercase">
                        Unit
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg text-slate-900 mb-1">{shop.id}</h3>
                      <div className="flex items-center gap-2 text-slate-400 text-sm">
                        <Scaling className="w-3.5 h-3.5" />
                        <span>{shop.grossSize} Gross SFT</span>
                      </div>
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Shop Detail Panel (Overlay) */}
          <AnimatePresence>
            {selectedShop && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm z-40 flex justify-end"
                onClick={() => setSelectedShop(null)}
              >
                <motion.div
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", damping: 30, stiffness: 300 }}
                  className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col p-8"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center justify-between mb-12">
                    <div className="bg-blueprint-light text-blueprint-blue px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                      Ground Floor Unit
                    </div>
                    <button 
                      onClick={() => setSelectedShop(null)}
                      className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                    >
                      <X className="w-6 h-6 text-slate-400" />
                    </button>
                  </div>

                  <div className="mb-10">
                    <div className="text-sm font-bold text-blueprint-blue mb-1 tracking-widest uppercase">Shop ID</div>
                    <h2 className="text-5xl text-slate-900 mb-2">{selectedShop.id}</h2>
                    <div className="h-1.5 w-24 bg-blueprint-blue rounded-full" />
                  </div>

                  {selectedShop.financials ? (
                    <div className="space-y-6 mb-10">
                      <div className="bg-slate-900 p-6 rounded-2xl shadow-xl shadow-slate-900/10">
                        <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Unit Amount</div>
                        <div className="text-3xl font-bold text-white font-display">Rs. {selectedShop.financials.totalAmount}</div>
                        <div className="text-[10px] text-slate-500 font-medium mt-1">SOLD RATE: {selectedShop.financials.soldRate}</div>
                      </div>

                      <div className="grid grid-cols-1 gap-3">
                        <div className="bg-green-50 border border-green-100 p-4 rounded-xl flex items-center justify-between">
                          <div>
                            <div className="text-[10px] font-bold text-green-600 uppercase tracking-wider">Received Amount</div>
                            <div className="text-xl font-bold text-green-700">Rs. {selectedShop.financials.receivedAmount}</div>
                          </div>
                          <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                          </div>
                        </div>

                        <div className="bg-red-50 border border-red-100 p-4 rounded-xl flex items-center justify-between">
                          <div>
                            <div className="text-[10px] font-bold text-red-600 uppercase tracking-wider">Receivable Amount</div>
                            <div className="text-xl font-bold text-red-700">Rs. {selectedShop.financials.receivableAmount}</div>
                          </div>
                          <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                            <Info className="w-4 h-4 text-red-400" />
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 gap-6 mb-12">
                      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <div className="flex items-center gap-2 text-slate-400 mb-2">
                          <Maximize2 className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase tracking-wide">Gross Area</span>
                        </div>
                        <div className="text-2xl font-bold text-slate-800">{selectedShop.grossSize}</div>
                        <div className="text-xs text-slate-400 font-medium">Square Feet</div>
                      </div>
                      <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                        <div className="flex items-center gap-2 text-slate-400 mb-2">
                          <Info className="w-4 h-4" />
                          <span className="text-xs font-bold uppercase tracking-wide">Status</span>
                        </div>
                        <div className="text-2xl font-bold text-green-600 italic">Available</div>
                        <div className="text-xs text-slate-400 font-medium">For Lease</div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-4 mb-auto">
                    <div className="bg-white p-6 rounded-2xl border-2 border-slate-50 flex items-center justify-between group cursor-pointer hover:border-blueprint-blue/30 transition-all">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-100 rounded-xl flex items-center justify-center">
                          <LayoutGrid className="w-5 h-5 text-slate-600" />
                        </div>
                        <div>
                          <div className="font-bold text-slate-900">View Floor Specs</div>
                          <div className="text-xs text-slate-400">Dimensions & technical layout</div>
                        </div>
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-blueprint-blue group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                    </div>
                  </div>

                  <button className="w-full bg-blueprint-blue hover:bg-blueprint-dark text-white font-bold py-5 rounded-2xl shadow-xl shadow-blue-900/20 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3">
                    INQUIRE ABOUT LEASE
                  </button>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </main>

      {/* Footer Info */}
      <footer className="bg-white border-t border-slate-200 px-6 py-3 flex items-center justify-between text-[10px] font-bold text-slate-400 tracking-[0.2em] uppercase z-30" id="main-footer">
        <div className="flex items-center gap-6">
          <span>Project: Vortex 5</span>
          <span>Architect: Saifullah Siddiqui / DB Studios</span>
        </div>
        <div className="flex items-center gap-6">
          <span>Scale: 3/32" = 1'-0"</span>
          <span>Sheet No: A-102a</span>
          <span>Date: 30-12-2022</span>
        </div>
      </footer>
    </div>
  );
}
