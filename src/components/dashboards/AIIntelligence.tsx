import React from 'react';
import { Brain, Cpu } from 'lucide-react';
import { AIComplaintAnalyzer } from '../AIComplaintAnalyzer';
import { AIImageDetection } from '../AIImageDetection';
import { predictionsList } from '../../data/mockData';

export const AIIntelligence: React.FC = () => {
  return (
    <div className="flex flex-col gap-6 w-full select-none">
      
      {/* Top Row: AI Predictions with Circular Gauges */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {predictionsList.map((pred) => {
          const radius = 26;
          const strokeWidth = 3;
          const circumference = 2 * Math.PI * radius;
          const strokeDashoffset = circumference - (pred.risk / 100) * circumference;

          return (
            <div 
              key={pred.id} 
              className={`glass-card p-4 rounded-xl border flex items-center justify-between hover:border-white/20 transition-all ${pred.borderColor} ${pred.glowColor}`}
            >
              <div className="space-y-1.5">
                <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block">AI Forecast</span>
                <h4 className="text-xs font-bold text-white leading-tight">{pred.name}</h4>
                <div className="text-[10px] text-gray-400 font-light truncate max-w-[150px] leading-relaxed">
                  {pred.action}
                </div>
              </div>

              {/* Glowing Circle Gauge */}
              <div className="relative w-14 h-14 flex items-center justify-center flex-shrink-0">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="28"
                    cy="28"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.03)"
                    strokeWidth={strokeWidth}
                  />
                  <circle
                    cx="28"
                    cy="28"
                    r={radius}
                    fill="none"
                    stroke={pred.id === 'traffic' ? '#06b6d4' : pred.id === 'waste' ? '#a855f7' : pred.id === 'flood' ? '#f97316' : '#ec4899'}
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    style={{
                      filter: `drop-shadow(0 0 3px ${pred.id === 'traffic' ? '#06b6d4' : pred.id === 'waste' ? '#a855f7' : pred.id === 'flood' ? '#f97316' : '#ec4899'})`,
                    }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-[10px] font-extrabold text-white leading-none">{pred.risk}%</span>
                  <span className="text-[6px] font-mono text-gray-500 leading-none">RISK</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom Section: Text Analyzer & CV Scanner */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        
        {/* Text Parsing Node */}
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-gray-500 uppercase tracking-widest pl-2">
            <Brain className="w-4 h-4 text-neon-purple animate-pulse" />
            <span>Natural Language Processing Node</span>
          </div>
          <AIComplaintAnalyzer />
        </div>

        {/* Vision Processing Node */}
        <div className="space-y-3">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-gray-500 uppercase tracking-widest pl-2">
            <Cpu className="w-4 h-4 text-neon-cyan animate-pulse" />
            <span>Computer Vision Optical Feed</span>
          </div>
          <AIImageDetection />
        </div>

      </div>

    </div>
  );
};
