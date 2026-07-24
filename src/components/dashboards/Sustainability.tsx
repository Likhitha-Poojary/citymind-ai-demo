import React, { useState } from 'react';
import { Leaf, Award, Recycle, Sparkles, Droplet, Zap } from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

interface GaugeProps {
  percentage: number;
  label: string;
  subLabel: string;
  icon: React.ComponentType<any>;
  strokeColor: string;
  glowColor: string;
}

const CircularGauge: React.FC<GaugeProps> = ({
  percentage,
  label,
  subLabel,
  icon: Icon,
  strokeColor,
  glowColor
}) => {
  const radius = 32;
  const strokeWidth = 4;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="glass-card p-5 rounded-2xl border border-white/5 bg-slate-900/20 flex flex-col items-center justify-between text-center min-h-[170px]">
      <div className="relative w-20 h-20 flex items-center justify-center">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.03)"
            strokeWidth={strokeWidth}
          />
          <circle
            cx="40"
            cy="40"
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              filter: `drop-shadow(0 0 5px ${glowColor})`,
              transition: 'stroke-dashoffset 0.8s ease-out'
            }}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon className="w-5 h-5 text-white opacity-70" />
        </div>
      </div>

      <div className="mt-3">
        <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block">{label}</span>
        <div className="flex items-baseline justify-center gap-1 mt-0.5">
          <span className="text-lg font-black text-white">{percentage}%</span>
          <span className="text-[8px] font-mono text-gray-400 font-light">{subLabel}</span>
        </div>
      </div>
    </div>
  );
};

export const Sustainability: React.FC = () => {
  // Policy Sliders
  const [transit, setTransit] = useState(50); // E-transit
  const [planting, setPlanting] = useState(40); // Urban planting
  const [grid, setGrid] = useState(60); // Solar grid integration

  // Recalculating circular progress indicators based on policies
  const airQuality = Math.min(100, Math.round(65 + transit * 0.25 + planting * 0.3));
  const carbonRed = Math.min(100, Math.round(45 + transit * 0.4 + grid * 0.35));
  const greenCover = Math.min(100, Math.round(50 + planting * 0.5));
  const energyEff = Math.min(100, Math.round(60 + grid * 0.45));
  const waterConserv = Math.round(75 + planting * 0.1);
  const recycleRate = Math.round(82 + transit * 0.15);

  // Carbon area chart mock data
  const weeklyEcoData = [
    { name: 'Mon', reduction: carbonRed - 5 },
    { name: 'Tue', reduction: carbonRed - 3 },
    { name: 'Wed', reduction: carbonRed - 4 },
    { name: 'Thu', reduction: carbonRed - 1 },
    { name: 'Fri', reduction: carbonRed },
    { name: 'Sat', reduction: carbonRed + 2 },
    { name: 'Sun', reduction: carbonRed + 1 }
  ];

  return (
    <div className="flex flex-col gap-6 w-full select-none">
      
      {/* 2-Column top section: Sliders + Area Graph */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left Side: Green Policy Sliders */}
        <div className="glass-card p-5 rounded-2xl border border-white/5 bg-slate-900/10 flex flex-col justify-between h-[300px]">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-5 h-5 text-neon-cyan animate-pulse" />
              <h3 className="text-sm font-semibold tracking-tight text-white uppercase font-mono text-gray-400">Green Policy Engine</h3>
            </div>
            
            <div className="space-y-4 font-mono text-xs text-gray-400">
              {/* Transit */}
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>E-Transit Expansion</span>
                  <span className="text-white font-bold">{transit}%</span>
                </div>
                <input
                  type="range" min="10" max="100" value={transit}
                  onChange={(e) => setTransit(Number(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-neon-cyan"
                />
              </div>

              {/* Urban planting */}
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Urban Forestation Initiative</span>
                  <span className="text-white font-bold">{planting}%</span>
                </div>
                <input
                  type="range" min="10" max="100" value={planting}
                  onChange={(e) => setPlanting(Number(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-neon-cyan"
                />
              </div>

              {/* Grid */}
              <div className="space-y-1">
                <div className="flex justify-between">
                  <span>Renewable Solar Subsidies</span>
                  <span className="text-white font-bold">{grid}%</span>
                </div>
                <input
                  type="range" min="10" max="100" value={grid}
                  onChange={(e) => setGrid(Number(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-neon-cyan"
                />
              </div>
            </div>
          </div>
          
          <div className="text-[10px] text-gray-500 font-sans leading-relaxed border-t border-white/5 pt-3 mt-4">
            AI is predicting real-time carbon and environmental offsets based on model multipliers.
          </div>
        </div>

        {/* Right Side: Carbon Reduction area chart */}
        <div className="xl:col-span-2 glass-card p-5 rounded-2xl border border-white/5 bg-slate-900/10 flex flex-col justify-between h-[300px]">
          <div>
            <h3 className="text-sm font-semibold tracking-tight text-white uppercase font-mono text-gray-400">Carbon Offset Progression</h3>
            <p className="text-[10px] text-gray-500">Live weekly index projection</p>
          </div>
          
          <div className="flex-1 min-h-0 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyEcoData} margin={{ top: 5, right: 10, left: -25, bottom: 5 }}>
                <defs>
                  <linearGradient id="sustainGreen" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(255,255,255,0.03)" vertical={false} />
                <XAxis dataKey="name" stroke="#4b5563" fontSize={10} fontStyle="mono" tickLine={false} />
                <YAxis stroke="#4b5563" fontSize={11} fontStyle="mono" tickLine={false} />
                <Tooltip content={({ active, payload }: any) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="glass-card p-2 rounded border border-white/10 text-xs font-mono">
                        <span className="text-gray-400">Carbon Offset:</span>
                        <span className="font-bold text-neon-green ml-1.5">{payload[0].value}%</span>
                      </div>
                    );
                  }
                  return null;
                }} />
                <Area type="monotone" dataKey="reduction" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#sustainGreen)" name="Carbon Reduction" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

      {/* Bottom Section: Circular Animated Widgets */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <CircularGauge percentage={airQuality} label="Air Quality" subLabel="AQI optimal" icon={Leaf} strokeColor="#06b6d4" glowColor="rgba(6,182,212,0.6)" />
        <CircularGauge percentage={carbonRed} label="Carbon Reduction" subLabel="Offset margin" icon={Award} strokeColor="#10b981" glowColor="rgba(16,185,129,0.6)" />
        <CircularGauge percentage={energyEff} label="Energy Efficiency" subLabel="Smart Grid" icon={Zap} strokeColor="#a855f7" glowColor="rgba(168,85,247,0.6)" />
        <CircularGauge percentage={recycleRate} label="Recycled Waste" subLabel="Collection rate" icon={Recycle} strokeColor="#ec4899" glowColor="rgba(236,72,153,0.6)" />
        <CircularGauge percentage={waterConserv} label="Water Conservation" subLabel="Leaks prevented" icon={Droplet} strokeColor="#3b82f6" glowColor="rgba(59,130,246,0.6)" />
        <CircularGauge percentage={greenCover} label="Green Coverage" subLabel="Urban canopy" icon={Sparkles} strokeColor="#10b981" glowColor="rgba(16,185,129,0.6)" />
      </div>

    </div>
  );
};
