import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertTriangle, FileText, 
  Presentation, Check, X, Sparkles, Trophy 
} from 'lucide-react';
import { executiveKpis } from '../../data/mockData';

export const ExecutiveOverview: React.FC = () => {
  const [reportState, setReportState] = useState<'idle' | 'generating' | 'done'>('idle');
  const [isPresenting, setIsPresenting] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleGenerateReport = () => {
    setReportState('generating');
    setTimeout(() => {
      setReportState('done');
      setTimeout(() => {
        setReportState('idle');
      }, 3000);
    }, 2000);
  };

  const slides = [
    {
      title: "CityMind AI Executive Scorecard",
      subtitle: "Global Municipal Performance Metrics",
      content: [
        { label: "Overall City Score", value: "88/100", status: "NOMINAL" },
        { label: "Budget Allocation Efficiency", value: "84%", status: "OPTIMIZED" },
        { label: "Citizen Satisfaction Rate", value: "89%", status: "INCREASING" }
      ]
    },
    {
      title: "Immediate Municipal Priorities",
      subtitle: "AI Flagged Urgent Intervention Tasks",
      content: [
        { label: "Ward 12 Solid Waste Overflow", value: "Immediate Collection Dispatch", status: "CRITICAL" },
        { label: "Subway Line A Hydraulic Leak", value: "Fissure Isolation", status: "URGENT" },
        { label: "Outer Ring Road Resurfacing", value: "Scheduled for 22:00", status: "ACTIVE" }
      ]
    }
  ];

  return (
    <div className="relative min-h-[500px] w-full select-none">
      
      {/* 2-Column Minimal Executive Dashboard */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        
        {/* Left Side Column: Core Indices & Action buttons */}
        <div className="space-y-6 xl:col-span-1">
          {/* Card 1: City Health Score */}
          <div className="glass-card p-6 rounded-2xl border border-white/5 bg-slate-900/10 text-center flex flex-col justify-center items-center h-48">
            <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-2">Overall City Score</span>
            <div className="text-5xl font-black text-white font-mono tracking-tight">{executiveKpis.cityScore}</div>
            <span className="text-[10px] font-mono text-neon-green tracking-wider uppercase font-semibold mt-2">● ALL OPERATIONS OPTIMAL</span>
          </div>

          {/* Card 2: Financial & Citizen Ratios */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-card p-4 rounded-xl border border-white/5 bg-slate-900/10 flex flex-col justify-center text-center">
              <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider block mb-1">Budget Efficiency</span>
              <div className="text-xl font-bold text-white font-mono">{executiveKpis.budgetEfficiency}%</div>
            </div>
            <div className="glass-card p-4 rounded-xl border border-white/5 bg-slate-900/10 flex flex-col justify-center text-center">
              <span className="text-[9px] font-mono text-gray-500 uppercase tracking-wider block mb-1">Citizen Satisfaction</span>
              <div className="text-xl font-bold text-white font-mono">{executiveKpis.citizenSatisfaction}%</div>
            </div>
          </div>

          {/* Quick Actions Panel */}
          <div className="glass-card p-5 rounded-xl border border-white/5 bg-slate-950/20 space-y-3">
            <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block mb-1">Executive Console</span>
            
            {/* Generate Report */}
            <button
              onClick={handleGenerateReport}
              disabled={reportState === 'generating'}
              className="w-full py-3 rounded-lg border border-white/5 hover:border-white/15 bg-white/5 hover:bg-white/10 text-xs font-mono text-gray-300 hover:text-white flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              {reportState === 'generating' ? (
                <span>COMPILING NEURAL TELEMETRY...</span>
              ) : reportState === 'done' ? (
                <span className="text-neon-green flex items-center gap-1.5"><Check className="w-3.5 h-3.5" /> PDF REPORT COMPILED</span>
              ) : (
                <>
                  <FileText className="w-4 h-4 text-neon-cyan" /> Generate AI Report
                </>
              )}
            </button>

            {/* Presentation Mode */}
            <button
              onClick={() => setIsPresenting(true)}
              className="w-full py-3 rounded-lg border border-neon-cyan/20 bg-neon-cyan/5 hover:bg-neon-cyan/15 text-xs font-mono text-neon-cyan flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              <Presentation className="w-4 h-4 text-neon-cyan" /> Launch Presentation Mode
            </button>
          </div>
        </div>

        {/* Right Side Column: Top Priorities & Department Rankings */}
        <div className="xl:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Section 1: Top 5 Priorities */}
          <div className="glass-card p-5 rounded-2xl border border-white/5 bg-slate-900/10 flex flex-col justify-between min-h-[300px]">
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-semibold tracking-tight text-white uppercase font-mono text-gray-400">Top 5 priorities</h3>
                <AlertTriangle className="w-4 h-4 text-neon-orange animate-pulse" />
              </div>

              <div className="space-y-2.5">
                {executiveKpis.priorities.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs border-b border-white/5 pb-2">
                    <div>
                      <span className="text-white font-medium block leading-snug">{item.title}</span>
                      <span className="text-[9px] text-gray-500 font-mono mt-0.5 block">{item.department}</span>
                    </div>
                    <span className="text-[9px] font-mono border border-neon-cyan/20 bg-neon-cyan/5 text-neon-cyan rounded px-1.5 py-0.5 shrink-0">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Section 2: Department Rankings */}
          <div className="glass-card p-5 rounded-2xl border border-white/5 bg-slate-900/10 flex flex-col justify-between min-h-[300px]">
            <div>
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-sm font-semibold tracking-tight text-white uppercase font-mono text-gray-400">Department performance rankings</h3>
                <Trophy className="w-4 h-4 text-neon-cyan" />
              </div>

              <div className="space-y-4">
                {executiveKpis.rankings.map((rank, idx) => (
                  <div key={idx} className="space-y-1.5 font-mono text-xs">
                    <div className="flex justify-between items-baseline">
                      <span className="text-white font-medium">#{idx + 1} {rank.name}</span>
                      <span className="text-white font-bold">{rank.score}%</span>
                    </div>
                    <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-blue`}
                        style={{ width: `${rank.score}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* ==========================================
          PRESENTATION MODE OVERLAY
          ========================================== */}
      <AnimatePresence>
        {isPresenting && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#020617] flex flex-col justify-between p-8 md:p-16 select-none"
          >
            {/* Top Bar */}
            <div className="flex justify-between items-center pb-6 border-b border-white/5">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-neon-cyan animate-pulse" />
                <span className="text-xs font-semibold tracking-widest text-white uppercase font-mono">
                  CITYMIND EXECUTIVE SCREENING
                </span>
              </div>
              <button
                onClick={() => setIsPresenting(false)}
                className="text-gray-400 hover:text-white cursor-pointer p-2 border border-white/10 rounded-lg hover:bg-white/5 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Slide Body */}
            <div className="flex-1 flex flex-col justify-center items-center max-w-4xl mx-auto text-center py-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-8"
                >
                  <div>
                    <span className="text-xs text-neon-cyan font-mono tracking-widest uppercase block mb-2">
                      {slides[currentSlide].subtitle}
                    </span>
                    <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
                      {slides[currentSlide].title}
                    </h2>
                  </div>

                  {/* Slide Content Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 w-full min-w-[320px] md:min-w-[700px]">
                    {slides[currentSlide].content.map((item, idx) => (
                      <div key={idx} className="glass-card p-6 rounded-2xl border border-white/5 bg-slate-900/10 text-center flex flex-col justify-center items-center min-h-[160px]">
                        <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest block mb-2">{item.label}</span>
                        <div className="text-3xl font-extrabold text-white font-mono tracking-tight">{item.value}</div>
                        <span className="text-[9px] font-mono text-neon-cyan tracking-wider uppercase font-semibold mt-2">● {item.status}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom Navigation */}
            <div className="flex justify-between items-center border-t border-white/5 pt-6">
              <span className="text-xs font-mono text-gray-500">
                SLIDE {currentSlide + 1} OF {slides.length}
              </span>
              <div className="flex gap-3">
                <button
                  onClick={() => setCurrentSlide(prev => Math.max(0, prev - 1))}
                  disabled={currentSlide === 0}
                  className={`px-4 py-2 border rounded-lg font-mono text-xs cursor-pointer ${
                    currentSlide === 0 
                      ? 'border-white/5 text-gray-600' 
                      : 'border-white/10 text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  Previous
                </button>
                <button
                  onClick={() => setCurrentSlide(prev => Math.min(slides.length - 1, prev + 1))}
                  disabled={currentSlide === slides.length - 1}
                  className={`px-4 py-2 border rounded-lg font-mono text-xs cursor-pointer ${
                    currentSlide === slides.length - 1 
                      ? 'border-white/5 text-gray-600' 
                      : 'border-white/10 text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  Next
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
};
