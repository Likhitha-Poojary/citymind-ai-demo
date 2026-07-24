import React from 'react';
import { sustainabilityMetrics } from '../data/mockData';

interface CircularGaugeProps {
  percentage: number;
  label: string;
  subLabel: string;
  icon: React.ComponentType<any>;
  strokeColor: string;
  glowColor: string;
}

const CircularGauge: React.FC<CircularGaugeProps> = ({
  percentage,
  label,
  subLabel,
  icon: Icon,
  strokeColor,
  glowColor
}) => {
  const radius = 28;
  const strokeWidth = 3.5;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex items-center gap-4 bg-slate-900/20 border border-white/5 rounded-xl p-3 hover:border-white/10 transition-colors">
      <div className="relative w-16 h-16 flex items-center justify-center flex-shrink-0">
        {/* SVG Circle Gauge */}
        <svg className="w-full h-full transform -rotate-90">
          {/* Background circle track */}
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.03)"
            strokeWidth={strokeWidth}
          />
          {/* Glowing active track */}
          <circle
            cx="32"
            cy="32"
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              filter: `drop-shadow(0 0 4px ${glowColor})`,
              transition: 'stroke-dashoffset 1s ease-out'
}}
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon className="w-4 h-4 text-white opacity-70" />
        </div>
      </div>
      <div>
        <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">
          {label}
        </span>
        <div className="flex items-baseline gap-1.5 mt-0.5">
          <span className="text-base font-extrabold text-white">{percentage}%</span>
          <span className="text-[9px] text-gray-400 font-mono font-light">{subLabel}</span>
        </div>
      </div>
    </div>
  );
};

export const SustainabilityPanel: React.FC = () => {
  const metrics = sustainabilityMetrics;

  return (
    <div className="glass-card p-5 rounded-2xl border border-white/5 bg-slate-900/10 select-none">
      <div className="mb-4">
        <h3 className="text-sm font-semibold tracking-tight text-white uppercase font-mono text-gray-400">Environmental Diagnostics</h3>
        <p className="text-xs text-gray-500">Real-time green metrics and sustainable development indices</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {metrics.map((metric, idx) => (
          <CircularGauge key={idx} {...metric} />
        ))}
      </div>
    </div>
  );
};
