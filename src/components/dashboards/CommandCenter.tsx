import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Cpu, Heart, Activity, AlertTriangle, 
  Compass, Thermometer 
} from 'lucide-react';
import { weatherIntelligence, executiveKpis } from '../../data/mockData';

export const CommandCenter: React.FC = () => {
  const [pulse, setPulse] = useState(false);
  const [liveScore, setLiveScore] = useState(88);

  useEffect(() => {
    // Dynamic values update periodically to feel alive
    const interval = setInterval(() => {
      setPulse(p => !p);
      setLiveScore(prev => {
        const diff = Math.random() > 0.5 ? 1 : -1;
        const target = prev + diff;
        return target > 100 ? 100 : target < 0 ? 0 : target;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-[600px] w-full flex items-center justify-center py-10 overflow-hidden select-none">
      
      {/* Background radial glow */}
      <div className="absolute inset-0 glow-radial-cyan opacity-40 pointer-events-none z-0" />

      {/* SVG Connecting Grid Overlay */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-70">
        <defs>
          <linearGradient id="cyanLine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#06b6d4" stopOpacity="1" />
            <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="purpleLine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" stopOpacity="1" />
            <stop offset="100%" stopColor="#ec4899" stopOpacity="0.3" />
          </linearGradient>
        </defs>

        {/* Floating connector paths linking core to nodes */}
        {/* Top Left */}
        <path d="M 50% 50% Q 25% 40%, 15% 20%" stroke="url(#cyanLine)" strokeWidth="1" strokeDasharray="6 4" fill="none" className="stroke-neon-cyan/60" />
        {/* Top Right */}
        <path d="M 50% 50% Q 75% 40%, 85% 20%" stroke="url(#cyanLine)" strokeWidth="1" strokeDasharray="6 4" fill="none" className="stroke-neon-cyan/60" />
        {/* Mid Left */}
        <path d="M 50% 50% Q 30% 50%, 10% 55%" stroke="url(#purpleLine)" strokeWidth="1" strokeDasharray="6 4" fill="none" className="stroke-neon-purple/60" />
        {/* Mid Right */}
        <path d="M 50% 50% Q 70% 50%, 90% 55%" stroke="url(#purpleLine)" strokeWidth="1" strokeDasharray="6 4" fill="none" className="stroke-neon-purple/60" />
        {/* Bottom Left */}
        <path d="M 50% 50% Q 25% 65%, 20% 85%" stroke="url(#cyanLine)" strokeWidth="1" strokeDasharray="6 4" fill="none" className="stroke-neon-cyan/60" />
        {/* Bottom Right */}
        <path d="M 50% 50% Q 75% 65%, 80% 85%" stroke="url(#cyanLine)" strokeWidth="1" strokeDasharray="6 4" fill="none" className="stroke-neon-cyan/60" />
      </svg>

      {/* Grid Layout containing center core and surrounding absolute cards */}
      <div className="relative w-full max-w-5xl h-[550px] flex items-center justify-center z-20">
        
        {/* ==========================================
            CENTER: Pulse AI Core
            ========================================== */}
        <div className="relative w-64 h-64 flex items-center justify-center">
          {/* External orbit ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 rounded-full border border-dashed border-neon-cyan/30 p-2 pointer-events-none"
          />
          {/* Mid rotating ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
            className="absolute w-52 h-52 rounded-full border border-neon-purple/35 p-3 pointer-events-none"
          >
            <div className="w-1.5 h-1.5 rounded-full bg-neon-purple absolute top-0 left-1/2 transform -translate-x-1/2 shadow-[0_0_8px_#a855f7]" />
            <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan absolute bottom-0 left-1/2 transform -translate-x-1/2 shadow-[0_0_8px_#06b6d4]" />
          </motion.div>

          {/* Focal glowing core */}
          <motion.div
            animate={{ scale: pulse ? 1.05 : 0.98 }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            className="w-36 h-36 rounded-full bg-gradient-to-tr from-neon-blue via-slate-900 to-neon-purple p-[1.5px] shadow-[0_0_35px_rgba(6,182,212,0.25)] flex items-center justify-center cursor-pointer group"
          >
            <div className="w-full h-full rounded-full bg-slate-950/95 flex flex-col items-center justify-center text-center p-2 relative overflow-hidden">
              <div className="absolute inset-0 bg-[#06b6d4]/5 blur-[8px] animate-pulse" />
              <Cpu className="w-9 h-9 text-neon-cyan animate-pulse z-10 mb-1" />
              <span className="text-[10px] font-mono text-neon-cyan tracking-wider font-bold z-10">AI COMMAND</span>
              <span className="text-[8px] font-mono text-gray-500 z-10 mt-0.5">CORE_ACTIVE_V4</span>
            </div>
          </motion.div>
        </div>

        {/* ==========================================
            SURROUNDING NODES
            ========================================== */}

        {/* Card 1: City Health Score (Top Left) */}
        <motion.div 
          initial={{ opacity: 0, x: -50, y: -50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          className="absolute top-2 left-6 w-56 glass-card p-4 rounded-xl border border-neon-cyan/20 bg-neon-cyan/5 hover:border-neon-cyan/40 transition-all group"
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-[9px] font-mono text-gray-400 font-bold tracking-wider uppercase">City Health Index</span>
            <Heart className="w-4 h-4 text-neon-cyan animate-pulse" />
          </div>
          <div className="text-2xl font-black text-white font-mono leading-none">{liveScore}/100</div>
          <p className="text-[10px] text-gray-500 font-mono mt-1">Grid parameters: OPTIMAL</p>
        </motion.div>

        {/* Card 2: Today's Predictions (Top Right) */}
        <motion.div 
          initial={{ opacity: 0, x: 50, y: -50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          className="absolute top-2 right-6 w-56 glass-card p-4 rounded-xl border border-neon-cyan/20 bg-neon-cyan/5 hover:border-neon-cyan/40 transition-all group"
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-[9px] font-mono text-gray-400 font-bold tracking-wider uppercase">AI Neural Forecast</span>
            <Activity className="w-4 h-4 text-neon-cyan" />
          </div>
          <div className="text-base font-bold text-white leading-tight">Traffic Risk: 92%</div>
          <p className="text-[9px] text-neon-cyan font-mono mt-1">Waste Overflow Alert: Ward 12</p>
        </motion.div>

        {/* Card 3: Emergency Alerts (Mid Left) */}
        <motion.div 
          initial={{ opacity: 0, x: -70 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-[210px] left-[-20px] w-56 glass-card p-4 rounded-xl border border-neon-purple/20 bg-neon-purple/5 hover:border-neon-purple/40 transition-all group"
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-[9px] font-mono text-gray-400 font-bold tracking-wider uppercase">Emergency Queue</span>
            <AlertTriangle className="w-4 h-4 text-neon-purple animate-bounce" />
          </div>
          <div className="text-xs font-semibold text-white leading-relaxed truncate">Water pressure leak: Line A</div>
          <p className="text-[9px] text-gray-500 font-mono mt-1">Telemetry alert registered 2m ago</p>
        </motion.div>

        {/* Card 4: Active Departments (Mid Right) */}
        <motion.div 
          initial={{ opacity: 0, x: 70 }}
          animate={{ opacity: 1, x: 0 }}
          className="absolute top-[210px] right-[-20px] w-56 glass-card p-4 rounded-xl border border-neon-purple/20 bg-neon-purple/5 hover:border-neon-purple/40 transition-all group"
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-[9px] font-mono text-gray-400 font-bold tracking-wider uppercase">Active Dispatch Units</span>
            <Cpu className="w-4 h-4 text-neon-purple" />
          </div>
          <div className="text-xs font-semibold text-white">5 Active Branches</div>
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden mt-1.5">
            <div className="h-full bg-neon-purple rounded-full w-[85%]" />
          </div>
          <span className="text-[9px] font-mono text-gray-500 block mt-1">Crews workload at 85% capacity</span>
        </motion.div>

        {/* Card 5: Weather Intelligence (Bottom Left) */}
        <motion.div 
          initial={{ opacity: 0, x: -50, y: 50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          className="absolute bottom-2 left-6 w-56 glass-card p-4 rounded-xl border border-neon-cyan/20 bg-neon-cyan/5 hover:border-neon-cyan/40 transition-all group"
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-[9px] font-mono text-gray-400 font-bold tracking-wider uppercase">Meteorological Data</span>
            <Thermometer className="w-4 h-4 text-neon-cyan" />
          </div>
          <div className="flex items-baseline gap-1.5">
            <span className="text-2xl font-black text-white font-mono leading-none">{weatherIntelligence.temp}</span>
            <span className="text-[10px] text-neon-cyan font-mono">{weatherIntelligence.condition}</span>
          </div>
          <p className="text-[9px] text-gray-500 font-mono mt-1">Wind load: {weatherIntelligence.wind}</p>
        </motion.div>

        {/* Card 6: Sustainability Score (Bottom Right) */}
        <motion.div 
          initial={{ opacity: 0, x: 50, y: 50 }}
          animate={{ opacity: 1, x: 0, y: 0 }}
          className="absolute bottom-2 right-6 w-56 glass-card p-4 rounded-xl border border-neon-cyan/20 bg-neon-cyan/5 hover:border-neon-cyan/40 transition-all group"
        >
          <div className="flex justify-between items-center mb-2">
            <span className="text-[9px] font-mono text-gray-400 font-bold tracking-wider uppercase">Sustainability Index</span>
            <Compass className="w-4 h-4 text-neon-cyan" />
          </div>
          <div className="text-2xl font-black text-white font-mono leading-none">{executiveKpis.budgetEfficiency}%</div>
          <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden mt-1.5">
            <div className="h-full bg-neon-cyan rounded-full w-[81%]" />
          </div>
          <span className="text-[9px] font-mono text-gray-500 block mt-1">Carbon offsets targets matched</span>
        </motion.div>

      </div>
    </div>
  );
};
