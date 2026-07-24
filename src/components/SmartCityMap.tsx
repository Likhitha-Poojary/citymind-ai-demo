import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, Trash2, Droplets, Car, ShieldAlert, Check, RefreshCw } from 'lucide-react';
import { type IssueMarker, initialIssues } from '../data/mockData';

export const SmartCityMap: React.FC = () => {
  const [issues, setIssues] = useState<IssueMarker[]>(initialIssues);
  const [selectedIssue, setSelectedIssue] = useState<IssueMarker | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'garbage' | 'pothole' | 'water' | 'traffic'>('all');
  const [layers, setLayers] = useState({
    grid: true,
    heatmap: false,
    drones: true,
  });
  const [dispatchStatus, setDispatchStatus] = useState<string | null>(null);

  const handleDispatch = (id: string) => {
    setDispatchStatus('processing');
    setTimeout(() => {
      setDispatchStatus('success');
      setTimeout(() => {
        setIssues(prev => prev.filter(issue => issue.id !== id));
        setSelectedIssue(null);
        setDispatchStatus(null);
      }, 1500);
    }, 2000);
  };

  const filteredIssues = activeFilter === 'all'
    ? issues
    : issues.filter(issue => issue.type === activeFilter);

  const getIcon = (type: string) => {
    switch (type) {
      case 'garbage': return Trash2;
      case 'pothole': return ShieldAlert;
      case 'water': return Droplets;
      case 'traffic': return Car;
      default: return AlertCircle;
    }
  };

  return (
    <div className="glass-card rounded-2xl border border-white/5 bg-slate-900/15 overflow-hidden flex flex-col lg:flex-row h-[550px] relative select-none">
      
      {/* Side Control Panel */}
      <div className="w-full lg:w-72 border-r border-white/5 bg-slate-950/30 p-5 flex flex-col justify-between z-10">
        <div>
          <h3 className="text-sm font-semibold tracking-tight text-white uppercase font-mono mb-4 text-gray-400">Map Terminal</h3>
          
          {/* Issue Filters */}
          <div className="mb-6">
            <span className="text-[10px] uppercase font-mono text-gray-500 tracking-wider block mb-2">Category Filters</span>
            <div className="flex flex-col gap-1.5">
              {[
                { id: 'all', label: 'All Anomalies' },
                { id: 'garbage', label: 'Garbage Overflow' },
                { id: 'pothole', label: 'Pothole Damage' },
                { id: 'water', label: 'Water Leakage' },
                { id: 'traffic', label: 'Traffic Congestion' }
              ].map(filter => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id as any)}
                  className={`w-full text-left text-xs font-mono px-3 py-2 rounded-lg transition-colors cursor-pointer flex items-center justify-between ${
                    activeFilter === filter.id 
                      ? 'bg-neon-cyan/15 border border-neon-cyan/30 text-neon-cyan font-bold' 
                      : 'border border-transparent text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {filter.label}
                  <span className="text-[10px] opacity-75">
                    ({filter.id === 'all' ? issues.length : issues.filter(i => i.type === filter.id).length})
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Holographic Layer Toggles */}
          <div>
            <span className="text-[10px] uppercase font-mono text-gray-500 tracking-wider block mb-2">Holo-Layers</span>
            <div className="flex flex-col gap-2">
              {Object.keys(layers).map((layerName) => (
                <label
                  key={layerName}
                  className="flex items-center justify-between text-xs font-mono text-gray-400 cursor-pointer hover:text-white"
                >
                  <span className="capitalize">{layerName} Overlay</span>
                  <input
                    type="checkbox"
                    checked={(layers as any)[layerName]}
                    onChange={(e) => setLayers(prev => ({ ...prev, [layerName]: e.target.checked }))}
                    className="accent-neon-cyan w-3.5 h-3.5 rounded border-white/10 bg-transparent cursor-pointer"
                  />
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* Console Footprint */}
        <div className="text-[9px] font-mono text-gray-600 border-t border-white/5 pt-4 mt-4 lg:mt-0">
          MAP ENGINE: HOLOGRID_V2.1<br/>
          CONNECTED DRONES: 8/8 ACTIVE
        </div>
      </div>

      {/* SVG Canvas Map Area */}
      <div className="flex-1 bg-slate-950/80 relative overflow-hidden flex items-center justify-center">
        {/* Futuristic Map Grid Backdrop */}
        <div className="absolute inset-0 cyber-grid opacity-15 pointer-events-none" />
        
        {/* SVG City Drawing */}
        <svg
          className="w-full h-full min-w-[700px] min-h-[400px] text-gray-800"
          viewBox="0 0 1000 500"
          style={{ transition: 'all 0.5s ease-out' }}
        >
          {/* Main roads layout */}
          <g opacity="0.3" strokeWidth="2.5" fill="none">
            {/* Expressways (glowing cyan/blue) */}
            <path d="M 50 120 L 950 120" stroke="#3b82f6" />
            <path d="M 50 280 L 950 280" stroke="#3b82f6" />
            <path d="M 380 30 L 380 470" stroke="#3b82f6" />
            <path d="M 620 30 L 620 470" stroke="#3b82f6" />
            
            {/* Connecting Roads (purple) */}
            <path d="M 50 200 L 950 200" stroke="#a855f7" strokeWidth="1" strokeDasharray="5,5" />
            <path d="M 50 370 L 950 370" stroke="#a855f7" strokeWidth="1" strokeDasharray="5,5" />
            <path d="M 200 30 L 200 470" stroke="#a855f7" strokeWidth="1" strokeDasharray="5,5" />
            <path d="M 800 30 L 800 470" stroke="#a855f7" strokeWidth="1" strokeDasharray="5,5" />
          </g>

          {/* Futuristic grid sector structures */}
          {layers.grid && (
            <g opacity="0.08" fill="none" stroke="#06b6d4" strokeWidth="1">
              {/* Sector Alpha */}
              <rect x="75" y="50" width="100" height="50" />
              <rect x="225" y="50" width="125" height="50" />
              {/* Sector Beta */}
              <rect x="410" y="50" width="180" height="50" />
              <rect x="650" y="50" width="120" height="50" />
              {/* Sector Gamma */}
              <rect x="75" y="145" width="275" height="110" />
              <rect x="410" y="145" width="180" height="110" />
              <rect x="650" y="145" width="275" height="110" />
            </g>
          )}

          {/* Drones scanning simulation */}
          {layers.drones && (
            <g>
              {/* Drone 1 */}
              <circle cx="210" cy="180" r="3" fill="#06b6d4" />
              <circle cx="210" cy="180" r="16" fill="none" stroke="#06b6d4" strokeWidth="0.5" strokeDasharray="4,4" className="animate-spin" style={{ transformOrigin: '210px 180px' }} />
              {/* Drone 2 */}
              <circle cx="680" cy="330" r="3" fill="#a855f7" />
              <circle cx="680" cy="330" r="20" fill="none" stroke="#a855f7" strokeWidth="0.5" strokeDasharray="4,4" className="animate-spin" style={{ transformOrigin: '680px 330px' }} />
            </g>
          )}

          {/* Heatmap intensity overlay */}
          {layers.heatmap && (
            <g opacity="0.25">
              <circle cx="380" cy="140" r="60" fill="url(#heatRed)" />
              <circle cx="620" cy="220" r="80" fill="url(#heatRed)" />
              <circle cx="740" cy="110" r="50" fill="url(#heatBlue)" />
              <defs>
                <radialGradient id="heatRed">
                  <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#ef4444" stopOpacity="0.0" />
                </radialGradient>
                <radialGradient id="heatBlue">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.0" />
                </radialGradient>
              </defs>
            </g>
          )}

          {/* Map Grid Labels */}
          <g fill="rgba(255,255,255,0.2)" fontSize="9" fontFamily="monospace" letterSpacing="1">
            <text x="75" y="45">SECTOR A-1</text>
            <text x="410" y="45">SECTOR B-2</text>
            <text x="650" y="45">SECTOR C-3</text>
            <text x="75" y="270">SECTOR D-4</text>
            <text x="650" y="270">SECTOR E-5</text>
          </g>
        </svg>

        {/* Interactive Incidents Markers */}
        {filteredIssues.map((issue) => {
          const IconComponent = getIcon(issue.type);
          const isSelected = selectedIssue?.id === issue.id;
          return (
            <div
              key={issue.id}
              className="absolute cursor-pointer group"
              style={{
                left: `${(issue.coordinates.x / 1000) * 100}%`,
                top: `${(issue.coordinates.y / 500) * 100}%`,
                transform: 'translate(-50%, -50%)',
              }}
              onClick={() => setSelectedIssue(issue)}
            >
              {/* Outer pulsing ring */}
              <span className={`absolute inset-0 rounded-full scale-[2.2] animate-ping opacity-60 border-2 ${
                issue.type === 'garbage' || issue.type === 'pothole'
                  ? 'border-red-500'
                  : issue.type === 'water'
                  ? 'border-orange-500'
                  : 'border-blue-500'
              }`} style={{ animationDuration: '2.5s' }} />

              {/* Pulsing focal point dot */}
              <span className={`absolute inset-0 rounded-full scale-[1.5] ${
                issue.type === 'garbage' || issue.type === 'pothole'
                  ? 'bg-red-500/20'
                  : issue.type === 'water'
                  ? 'bg-orange-500/20'
                  : 'bg-blue-500/20'
              }`} />

              {/* Central Marker Bubble */}
              <div className={`w-8 h-8 rounded-full border bg-slate-950 flex items-center justify-center transition-all duration-300 relative z-10 ${
                isSelected 
                  ? 'border-neon-cyan scale-110 shadow-[0_0_12px_rgba(6,182,212,0.6)]' 
                  : 'border-white/20 group-hover:border-white/50 group-hover:scale-105'
              }`}>
                <IconComponent className={`w-4 h-4 ${
                  issue.type === 'garbage' || issue.type === 'pothole'
                    ? 'text-red-400'
                    : issue.type === 'water'
                    ? 'text-orange-400'
                    : 'text-blue-400'
                }`} />
              </div>
            </div>
          );
        })}

        {/* Selected Issue Inspection Drawer Overlay */}
        <AnimatePresence>
          {selectedIssue && (
            <motion.div
              initial={{ opacity: 0, x: 50, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 50, scale: 0.95 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="absolute right-4 bottom-4 top-4 w-80 glass-card rounded-xl border border-white/10 p-5 flex flex-col justify-between z-20 backdrop-blur-xl"
            >
              <div>
                {/* Header */}
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-[9px] uppercase font-mono tracking-widest font-bold text-gray-500 block mb-0.5">
                      ANOMALY DETECTED
                    </span>
                    <h4 className="text-lg font-bold text-white leading-tight">
                      {selectedIssue.title}
                    </h4>
                  </div>
                  <button
                    onClick={() => setSelectedIssue(null)}
                    className="text-gray-400 hover:text-white cursor-pointer text-xs font-semibold px-2 py-0.5 border border-white/5 rounded"
                  >
                    Esc
                  </button>
                </div>

                {/* KPI details in Drawer */}
                <div className="grid grid-cols-2 gap-2 mb-4 font-mono text-[10px]">
                  <div className="bg-white/5 p-2 rounded">
                    <span className="text-gray-500 block">SEVERITY</span>
                    <span className={`font-bold ${
                      selectedIssue.status === 'Critical' ? 'text-red-400' : 'text-orange-400'
                    }`}>{selectedIssue.status}</span>
                  </div>
                  <div className="bg-white/5 p-2 rounded">
                    <span className="text-gray-500 block">AI CONFIDENCE</span>
                    <span className="font-bold text-neon-cyan">{selectedIssue.confidence}%</span>
                  </div>
                </div>

                {/* Text descriptions */}
                <div className="text-xs text-gray-300 font-light space-y-3">
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 block">LOCATION</span>
                    <span className="font-medium text-white">{selectedIssue.location}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 block">DEPARTMENT IN CHARGE</span>
                    <span className="font-medium text-white">{selectedIssue.department}</span>
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-gray-500 block">TELEMETRY DIAGNOSIS</span>
                    <p className="leading-relaxed text-gray-400">{selectedIssue.details}</p>
                  </div>
                </div>
              </div>

              {/* Triage Actions */}
              <div className="border-t border-white/5 pt-4">
                {dispatchStatus === 'success' ? (
                  <div className="w-full py-2.5 rounded-lg bg-neon-green/10 border border-neon-green/30 text-neon-green text-xs font-mono font-semibold flex items-center justify-center gap-2">
                    <Check className="w-4 h-4" />
                    DISPATCH AUTHORIZED
                  </div>
                ) : (
                  <button
                    onClick={() => handleDispatch(selectedIssue.id)}
                    disabled={dispatchStatus === 'processing'}
                    className={`w-full py-2.5 rounded-lg text-xs font-mono font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer ${
                      dispatchStatus === 'processing'
                        ? 'bg-white/5 border border-white/10 text-gray-400'
                        : 'bg-gradient-to-r from-neon-cyan to-neon-blue hover:opacity-95 text-black'
                    }`}
                  >
                    {dispatchStatus === 'processing' ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        TRANSMITTING ORDER...
                      </>
                    ) : (
                      <>
                        Authorize Dispatch
                      </>
                    )}
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
