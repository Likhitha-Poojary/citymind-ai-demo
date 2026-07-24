import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Terminal, ArrowRight, ShieldAlert, Cpu } from 'lucide-react';
import { analyzerPresets } from '../data/mockData';

interface AnalysisResult {
  category: string;
  priority: 'High' | 'Medium' | 'Low';
  department: string;
  action: string;
  confidence: number;
}

const presets = analyzerPresets;

export const AIComplaintAnalyzer: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [step, setStep] = useState(0);

  const steps = [
    'Parsing natural language tokens...',
    'Performing neural semantic layout match...',
    'Evaluating departmental routing schema...',
    'Calculating severity index matrix...',
    'Finalizing recommended municipal action...'
  ];

  const handleAnalyze = () => {
    if (!inputText.trim()) return;
    setIsAnalyzing(true);
    setResult(null);
    setStep(0);

    // Simulate stepping through parsing phases
    const interval = setInterval(() => {
      setStep(prev => {
        if (prev >= steps.length - 1) {
          clearInterval(interval);
          setTimeout(() => {
            // Find matched preset or use a fallback
            const match = presets.find(p => 
              inputText.toLowerCase().includes(p.text.substring(0, 10).toLowerCase())
            );
            if (match) {
              setResult(match.result);
            } else {
              setResult({
                category: "General Inquiry",
                priority: "Medium",
                department: "Municipal Helpdesk",
                action: "Citizen Support Dispatch",
                confidence: 84,
              });
            }
            setIsAnalyzing(false);
          }, 600);
          return prev;
        }
        return prev + 1;
      });
    }, 500);
  };

  const selectPreset = (text: string) => {
    setInputText(text);
    setResult(null);
  };

  return (
    <div className="glass-card p-6 rounded-2xl border border-white/5 bg-slate-900/10 flex flex-col md:flex-row gap-6 select-none">
      
      {/* Input Side */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-neon-cyan animate-pulse" />
            <h3 className="text-sm font-semibold tracking-tight text-white uppercase font-mono text-gray-400">AI Incident Classifier</h3>
          </div>
          
          <p className="text-xs text-gray-500 mb-4 leading-relaxed font-light">
            Enter a civic complaint in plain English. The natural language engine will parse the category, assign severity, and route to the correct municipal response team.
          </p>

          {/* Text Area */}
          <div className="relative mb-6">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="e.g., Garbage containers overflowing at Civic Park..."
              className="w-full h-32 rounded-xl bg-slate-950/80 border border-white/10 hover:border-white/20 focus:border-neon-cyan/50 focus:outline-none p-4 text-sm text-white placeholder-gray-600 resize-none font-sans transition-all"
            />
            {inputText && (
              <button
                onClick={() => setInputText('')}
                className="absolute right-3 bottom-3 text-[10px] font-mono text-gray-500 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Presets List */}
          <div className="mb-4">
            <span className="text-[10px] uppercase font-mono text-gray-500 tracking-wider block mb-2">Simulated Samples</span>
            <div className="flex flex-wrap gap-2">
              {presets.map((preset, idx) => (
                <button
                  key={idx}
                  onClick={() => selectPreset(preset.text)}
                  className="text-[10px] font-mono border border-white/5 rounded-lg px-3 py-1.5 bg-white/5 hover:bg-neon-cyan/10 hover:border-neon-cyan/30 text-gray-400 hover:text-white transition-all text-left cursor-pointer"
                >
                  {preset.text}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Trigger Button */}
        <button
          onClick={handleAnalyze}
          disabled={isAnalyzing || !inputText.trim()}
          className={`w-full py-3.5 rounded-xl font-mono text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all ${
            isAnalyzing || !inputText.trim()
              ? 'bg-white/5 border border-white/10 text-gray-500'
              : 'bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple text-black font-bold shadow-lg shadow-neon-blue/15 hover:opacity-95'
          }`}
        >
          {isAnalyzing ? 'RUNNING PARSER DIAGNOSTICS...' : 'EXECUTE AI CLASSIFIER'}
          {!isAnalyzing && <ArrowRight className="w-4 h-4" />}
        </button>
      </div>

      {/* Output Side */}
      <div className="w-full md:w-96 rounded-xl border border-white/5 bg-slate-950/50 p-5 flex flex-col justify-center min-h-[300px] relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />

        <AnimatePresence mode="wait">
          {/* 1. Empty State */}
          {!isAnalyzing && !result && (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center p-6 flex flex-col items-center justify-center h-full"
            >
              <Terminal className="w-10 h-10 text-gray-600 mb-4 animate-pulse" />
              <span className="text-xs font-mono text-gray-500 uppercase tracking-widest font-semibold">
                Await Trigger Output
              </span>
              <p className="text-[10px] text-gray-600 font-mono mt-1">
                Enter details and press Analyze to display AI classifications.
              </p>
            </motion.div>
          )}

          {/* 2. Loading State */}
          {isAnalyzing && (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-4 font-mono text-[11px] text-gray-400"
            >
              <div className="flex items-center gap-2 text-neon-cyan animate-pulse">
                <Cpu className="w-4 h-4" />
                <span>COGNITIVE PIPELINE EXECUTION</span>
              </div>
              
              {/* Progress Bar */}
              <div className="w-full bg-white/10 h-1 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: steps.length * 0.5, ease: 'linear' }}
                  className="h-full bg-neon-cyan shadow-[0_0_8px_#06b6d4]"
                />
              </div>

              {/* Status Stepper */}
              <div className="space-y-2 pt-2">
                {steps.map((s, idx) => (
                  <div
                    key={idx}
                    className={`flex items-center gap-2 transition-all ${
                      idx === step 
                        ? 'text-white font-semibold' 
                        : idx < step 
                        ? 'text-neon-cyan/50' 
                        : 'opacity-25'
                    }`}
                  >
                    <span className="text-[9px] font-bold">[{idx + 1}]</span>
                    <span>{s}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* 3. Result State */}
          {!isAnalyzing && result && (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-5"
            >
              <div className="flex justify-between items-center pb-3 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-neon-cyan animate-ping" />
                  <span className="text-xs font-mono text-neon-cyan uppercase tracking-wider font-semibold">Triage Output</span>
                </div>
                <span className="text-[10px] font-mono text-gray-500 uppercase">SYS_LOG #9275</span>
              </div>

              <div className="space-y-4">
                {/* Confidence Level */}
                <div className="bg-white/5 p-3 rounded-lg flex items-center justify-between">
                  <span className="text-xs text-gray-400 font-mono">Neural Confidence</span>
                  <div className="text-right">
                    <span className="text-lg font-bold text-neon-cyan font-mono">{result.confidence}%</span>
                    <span className="text-[9px] text-gray-500 font-mono block">VERIFIED BY AGY-V4</span>
                  </div>
                </div>

                {/* Category */}
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase block mb-1">Assigned Category</span>
                  <span className="text-sm font-semibold text-white bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 block">
                    {result.category}
                  </span>
                </div>

                {/* Priority & Department Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 uppercase block mb-1">Priority Rank</span>
                    <span className={`text-xs font-bold font-mono border rounded-lg px-3 py-1.5 block text-center ${
                      result.priority === 'High' 
                        ? 'border-red-500/20 bg-red-500/5 text-red-400' 
                        : 'border-orange-500/20 bg-orange-500/5 text-orange-400'
                    }`}>
                      {result.priority}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 uppercase block mb-1">Assigned Unit</span>
                    <span className="text-xs font-semibold text-white bg-white/5 border border-white/10 rounded-lg px-2 py-1.5 block text-center truncate">
                      {result.department}
                    </span>
                  </div>
                </div>

                {/* Action */}
                <div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase block mb-1">Recommended Dispatch</span>
                  <div className="flex items-center gap-2 text-xs font-semibold text-white bg-neon-cyan/5 border border-neon-cyan/20 rounded-lg px-3 py-2">
                    <ShieldAlert className="w-4 h-4 text-neon-cyan flex-shrink-0" />
                    <span className="truncate">{result.action}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
