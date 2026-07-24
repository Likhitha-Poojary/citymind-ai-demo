import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, ShieldAlert, Cpu, RefreshCw } from 'lucide-react';

interface DetectionResult {
  detected: string;
  severity: 'Critical' | 'Moderate' | 'Warning';
  confidence: number;
  department: string;
  bbox: { x: number; y: number; w: number; h: number };
}

// Preset Targets for Simulation
const presets = [
  {
    id: 'pothole',
    name: 'Sector 4 Road Damage',
    type: 'Pothole',
    svgColor: 'stroke-neon-cyan',
    result: {
      detected: 'Pothole (Structural Break)',
      severity: 'Critical' as const,
      confidence: 95,
      department: 'Road Maintenance',
      bbox: { x: 35, y: 40, w: 45, h: 30 }
    },
    // Drawing a stylized grid representation of the problem
    draw: () => (
      <svg className="w-full h-full bg-slate-950" viewBox="0 0 200 120">
        <defs>
          <radialGradient id="potholeGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#1e293b" />
            <stop offset="70%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#020617" />
          </radialGradient>
        </defs>
        <rect width="200" height="120" fill="url(#potholeGrad)" />
        {/* Road lanes */}
        <line x1="0" y1="60" x2="200" y2="60" stroke="rgba(255,255,255,0.05)" strokeWidth="6" strokeDasharray="10,8" />
        <line x1="0" y1="20" x2="200" y2="20" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
        <line x1="0" y1="100" x2="200" y2="100" stroke="rgba(255,255,255,0.08)" strokeWidth="2" />
        {/* Pothole cracks */}
        <path d="M 80 50 L 100 45 L 120 52 L 130 65 L 110 75 L 90 70 L 75 58 Z" fill="rgba(0,0,0,0.6)" stroke="#ef4444" strokeWidth="1" />
        <path d="M 100 45 L 95 30 M 120 52 L 135 48 M 110 75 L 115 88 M 90 70 L 80 82" stroke="#ef4444" strokeWidth="0.5" opacity="0.7" />
        {/* Mesh grid */}
        <path d="M 0 0 L 200 120 M 200 0 L 0 120" stroke="rgba(255,255,255,0.02)" strokeWidth="0.5" />
      </svg>
    )
  },
  {
    id: 'garbage',
    name: 'Ward 12 Depot Overflow',
    type: 'Waste Accumulation',
    svgColor: 'stroke-neon-purple',
    result: {
      detected: 'Garbage Overflow (Solid Waste)',
      severity: 'Critical' as const,
      confidence: 96,
      department: 'Sanitation Dept',
      bbox: { x: 25, y: 25, w: 50, h: 55 }
    },
    draw: () => (
      <svg className="w-full h-full bg-slate-950" viewBox="0 0 200 120">
        <rect width="200" height="120" fill="#0b0f19" />
        {/* Sidewalk border */}
        <line x1="0" y1="90" x2="200" y2="90" stroke="rgba(255,255,255,0.1)" strokeWidth="4" />
        {/* Dumpster Bin */}
        <rect x="75" y="45" width="50" height="45" fill="none" stroke="#06b6d4" strokeWidth="1.5" />
        <line x1="75" y1="60" x2="125" y2="60" stroke="#06b6d4" strokeWidth="0.5" />
        {/* Overflowing heaps */}
        <path d="M 65 45 C 75 20, 125 20, 135 45 Z" fill="rgba(168,85,247,0.2)" stroke="#a855f7" strokeWidth="1" />
        <circle cx="85" cy="35" r="4" fill="rgba(168,85,247,0.4)" />
        <circle cx="115" cy="32" r="5" fill="rgba(168,85,247,0.4)" />
        <path d="M 60 70 L 70 85 L 60 90 Z" fill="rgba(168,85,247,0.2)" stroke="#a855f7" strokeWidth="0.5" />
        {/* Grid lines */}
        <circle cx="100" cy="60" r="40" fill="none" stroke="rgba(255,255,255,0.02)" strokeWidth="0.5" />
      </svg>
    )
  },
  {
    id: 'flood',
    name: 'Subway Line A Ingress',
    type: 'Fluid Pooling',
    svgColor: 'stroke-neon-orange',
    result: {
      detected: 'Flood Risk (Water Pooling)',
      severity: 'Moderate' as const,
      confidence: 89,
      department: 'Water Supply Board',
      bbox: { x: 15, y: 55, w: 70, h: 35 }
    },
    draw: () => (
      <svg className="w-full h-full bg-slate-950" viewBox="0 0 200 120">
        <rect width="200" height="120" fill="#080c14" />
        {/* Tunnel walls */}
        <path d="M 20 120 L 20 20 C 20 20, 100 0, 180 20 L 180 120" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="2" />
        {/* Railway tracks */}
        <line x1="50" y1="120" x2="70" y2="40" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        <line x1="150" y1="120" x2="130" y2="40" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
        {/* Water pooling waves */}
        <path d="M 30 90 Q 60 85 90 92 Q 130 98 170 90 L 180 120 L 20 120 Z" fill="rgba(249,115,22,0.15)" stroke="#f97316" strokeWidth="1" />
        <path d="M 40 100 Q 80 95 120 102 Q 150 105 160 98" stroke="#f97316" strokeWidth="0.5" opacity="0.6" />
        {/* Scanning lines */}
        <line x1="100" y1="0" x2="100" y2="120" stroke="rgba(255,255,255,0.02)" strokeWidth="0.5" />
      </svg>
    )
  }
];

export const AIImageDetection: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<string>('pothole');
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(presets[0].result);

  const handleScan = () => {
    setIsScanning(true);
    setResult(null);

    // Simulate scanning beam timing
    setTimeout(() => {
      const match = presets.find(p => p.id === selectedPreset);
      if (match) {
        setResult(match.result);
      }
      setIsScanning(false);
    }, 2500);
  };

  const handleSelectPreset = (id: string) => {
    setSelectedPreset(id);
    const match = presets.find(p => p.id === id);
    if (match) {
      setResult(match.result);
    }
  };

  const currentPreset = presets.find(p => p.id === selectedPreset) || presets[0];

  return (
    <div className="glass-card p-6 rounded-2xl border border-white/5 bg-slate-900/10 flex flex-col xl:flex-row gap-6 select-none">
      
      {/* Selector and Options Panel */}
      <div className="w-full xl:w-80 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Eye className="w-5 h-5 text-neon-cyan animate-pulse" />
            <h3 className="text-sm font-semibold tracking-tight text-white uppercase font-mono text-gray-400">Computer Vision Node</h3>
          </div>
          
          <p className="text-xs text-gray-500 mb-6 leading-relaxed font-light">
            Select a simulated optical telemetry feed to run convolution filters and identify structural or municipal distress.
          </p>

          <span className="text-[10px] uppercase font-mono text-gray-500 tracking-wider block mb-2.5">Available CCTV Feeds</span>
          <div className="flex flex-col gap-2 mb-6">
            {presets.map((preset) => (
              <button
                key={preset.id}
                onClick={() => handleSelectPreset(preset.id)}
                disabled={isScanning}
                className={`w-full text-left font-mono text-xs p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between ${
                  selectedPreset === preset.id
                    ? 'bg-neon-cyan/10 border-neon-cyan/35 text-white font-bold'
                    : 'bg-white/5 border-transparent text-gray-400 hover:text-white hover:bg-white/10'
                }`}
              >
                <div className="flex flex-col">
                  <span>{preset.name}</span>
                  <span className="text-[9px] text-gray-500 font-light mt-0.5">{preset.type}</span>
                </div>
                <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan" />
              </button>
            ))}
          </div>
        </div>

        {/* Action button */}
        <button
          onClick={handleScan}
          disabled={isScanning}
          className={`w-full py-3.5 rounded-xl font-mono text-xs font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all ${
            isScanning
              ? 'bg-white/5 border border-white/10 text-gray-500'
              : 'bg-gradient-to-r from-neon-cyan to-neon-blue text-black font-bold shadow-lg shadow-neon-blue/15 hover:opacity-95'
          }`}
        >
          {isScanning ? 'RUNNING DETECTOR FILTERS...' : 'START INTEL SCAN'}
        </button>
      </div>

      {/* Screen Area with laser overlay */}
      <div className="flex-1 flex flex-col md:flex-row gap-6">
        {/* Holographic Video Monitor */}
        <div className="flex-1 relative aspect-video rounded-xl border border-white/10 overflow-hidden bg-black/90 flex items-center justify-center min-h-[220px]">
          {/* Base drawing */}
          {currentPreset.draw()}

          {/* Scanning Beam Overlay */}
          <AnimatePresence>
            {isScanning && (
              <motion.div
                initial={{ top: '0%' }}
                animate={{ top: ['0%', '98%', '0%'] }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-neon-cyan to-transparent shadow-[0_0_8px_#06b6d4] z-20 pointer-events-none"
              />
            )}
          </AnimatePresence>

          {/* Scanner Overlay HUD */}
          <div className="absolute inset-0 p-3 font-mono text-[9px] text-gray-500 flex flex-col justify-between pointer-events-none z-10">
            <div className="flex justify-between items-start">
              <span>NODE_ID: CV_GRID_482</span>
              <span>RESOL: 1080P // AUTO</span>
            </div>
            <div className="flex justify-between items-end">
              <span className={isScanning ? 'text-neon-cyan animate-pulse' : ''}>
                {isScanning ? '● ANALYZING STREAM' : '● IDLE'}
              </span>
              <span>RATE: 60 FPS</span>
            </div>
          </div>

          {/* Draw Bounding Box when scanned successfully */}
          {!isScanning && result && (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="absolute border-2 border-red-500 bg-red-500/10 pointer-events-none flex flex-col justify-between p-1 z-15"
              style={{
                left: `${result.bbox.x}%`,
                top: `${result.bbox.y}%`,
                width: `${result.bbox.w}%`,
                height: `${result.bbox.h}%`,
              }}
            >
              {/* Corner markers */}
              <div className="absolute -top-1 -left-1 w-2.5 h-2.5 border-t-2 border-l-2 border-red-400" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 border-t-2 border-r-2 border-red-400" />
              <div className="absolute -bottom-1 -left-1 w-2.5 h-2.5 border-b-2 border-l-2 border-red-400" />
              <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 border-b-2 border-r-2 border-red-400" />
              
              {/* ID tag */}
              <span className="bg-red-500 text-black text-[7px] font-bold uppercase tracking-wide px-1 self-start font-mono leading-none py-0.5 rounded-sm">
                ANOMALY_A ({result.confidence}%)
              </span>
            </motion.div>
          )}
        </div>

        {/* Telemetry Output Details Panel */}
        <div className="w-full md:w-80 rounded-xl border border-white/5 bg-slate-950/50 p-5 flex flex-col justify-center min-h-[220px] relative overflow-hidden">
          <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />

          <AnimatePresence mode="wait">
            {!isScanning && !result && (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center p-6 flex flex-col items-center justify-center h-full"
              >
                <Eye className="w-10 h-10 text-gray-600 mb-4 animate-pulse" />
                <span className="text-xs font-mono text-gray-500 uppercase tracking-widest font-semibold">
                  Awaiting Optical Scan
                </span>
                <p className="text-[10px] text-gray-600 font-mono mt-1">
                  Trigger scan to run convolution matrices.
                </p>
              </motion.div>
            )}

            {isScanning && (
              <motion.div
                key="scanning"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-4 font-mono text-[11px] text-gray-400"
              >
                <div className="flex items-center gap-2 text-neon-cyan animate-pulse">
                  <Cpu className="w-4 h-4" />
                  <span>CONVOLUTION MATRIX ACTIVE</span>
                </div>
                
                <div className="space-y-2 pt-2">
                  <div className="flex justify-between border-b border-white/5 py-1">
                    <span>Hough Transform</span>
                    <span className="text-neon-cyan">RUNNING</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 py-1">
                    <span>Sobel Edge Detection</span>
                    <span className="text-neon-cyan">RUNNING</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 py-1">
                    <span>Bounding Resolution</span>
                    <span className="text-gray-600">PENDING</span>
                  </div>
                </div>

                <div className="flex justify-center pt-2">
                  <RefreshCw className="w-6 h-6 animate-spin text-neon-cyan" />
                </div>
              </motion.div>
            )}

            {!isScanning && result && (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-5"
              >
                <div className="flex justify-between items-center pb-3 border-b border-white/5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                    <span className="text-xs font-mono text-red-400 uppercase tracking-wider font-semibold">Tele-Data Log</span>
                  </div>
                  <span className="text-[10px] font-mono text-gray-500 uppercase">NODE #0947</span>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 uppercase block mb-1">Detected Feature</span>
                    <span className="text-sm font-semibold text-white bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 block">
                      {result.detected}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="text-[10px] font-mono text-gray-500 uppercase block mb-1">Severity</span>
                      <span className={`text-xs font-bold font-mono border rounded-lg px-3 py-1.5 block text-center ${
                        result.severity === 'Critical' 
                          ? 'border-red-500/20 bg-red-500/5 text-red-400' 
                          : 'border-orange-500/20 bg-orange-500/5 text-orange-400'
                      }`}>
                        {result.severity}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-gray-500 uppercase block mb-1">Optical Rating</span>
                      <span className="text-xs font-bold font-mono border border-neon-cyan/20 bg-neon-cyan/5 text-neon-cyan rounded-lg px-2 py-1.5 block text-center">
                        {result.confidence}% Match
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono text-gray-500 uppercase block mb-1">Routing Recommendation</span>
                    <div className="flex items-center gap-2 text-xs font-semibold text-white bg-white/5 border border-white/10 rounded-lg px-3 py-2">
                      <ShieldAlert className="w-4 h-4 text-neon-cyan flex-shrink-0" />
                      <span className="truncate">{result.department}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
