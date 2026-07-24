import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Truck, ListTodo, ShieldCheck } from 'lucide-react';
import { resourceNodes, type ResourceNode } from '../../data/mockData';

export const ResourceControl: React.FC = () => {
  const [selectedNode, setSelectedNode] = useState<ResourceNode>(resourceNodes[0]);

  return (
    <div className="glass-card p-6 rounded-2xl border border-white/5 bg-slate-900/10 flex flex-col xl:flex-row gap-6 select-none min-h-[550px] relative overflow-hidden">
      
      {/* Background cyber grid */}
      <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />

      {/* Left Area: Glowing Interactive Node Diagram */}
      <div className="flex-1 bg-slate-950/80 rounded-xl border border-white/5 relative min-h-[350px] overflow-hidden flex items-center justify-center">
        
        {/* SVG Network Pipelines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-50">
          <g stroke="rgba(255,255,255,0.04)" strokeWidth="1">
            <line x1="25%" y1="30%" x2="50%" y2="22%" />
            <line x1="50%" y1="22%" x2="75%" y2="36%" />
            <line x1="25%" y1="30%" x2="38%" y2="70%" />
            <line x1="75%" y1="36%" x2="62%" y2="74%" />
            <line x1="38%" y1="70%" x2="62%" y2="74%" />
            <line x1="50%" y1="22%" x2="38%" y2="70%" />
            <line x1="50%" y1="22%" x2="62%" y2="74%" />
          </g>
          {/* Pulsing highlights for connections */}
          <line x1="25%" y1="30%" x2="50%" y2="22%" stroke="#06b6d4" strokeWidth="1" strokeDasharray="5 5" className="animate-[dash_15s_linear_infinite]" />
          <line x1="50%" y1="22%" x2="75%" y2="36%" stroke="#a855f7" strokeWidth="1" strokeDasharray="5 5" className="animate-[dash_15s_linear_infinite_reverse]" />
          <line x1="38%" y1="70%" x2="62%" y2="74%" stroke="#10b981" strokeWidth="1" strokeDasharray="5 5" className="animate-[dash_15s_linear_infinite]" />
        </svg>

        {/* Floating Interactive Nodes */}
        {resourceNodes.map((node) => {
          const NodeIcon = node.icon;
          const isSelected = selectedNode.id === node.id;
          return (
            <div
              key={node.id}
              onClick={() => setSelectedNode(node)}
              className="absolute cursor-pointer group"
              style={{
                left: `${node.coordinates.x / 1000 * 100}%`,
                top: `${node.coordinates.y / 500 * 100}%`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              {/* Outer pulsing circle ring */}
              {isSelected && (
                <span className="absolute inset-0 rounded-full scale-[2.2] animate-ping opacity-30 border border-white" style={{ animationDuration: '2s' }} />
              )}

              {/* Node Circle */}
              <div 
                className={`w-14 h-14 rounded-full border bg-slate-950 flex flex-col items-center justify-center transition-all duration-300 relative z-10 hover:scale-105 ${
                  isSelected 
                    ? `border-neon-cyan shadow-[0_0_15px_rgba(6,182,212,0.5)]` 
                    : 'border-white/10 group-hover:border-white/30'
                }`}
              >
                <div className="absolute inset-0 bg-white/5 rounded-full" />
                <NodeIcon className={`w-5 h-5 relative z-10 ${
                  isSelected ? 'text-neon-cyan' : 'text-gray-400'
                }`} />
                <span className="text-[7px] font-mono text-gray-500 uppercase tracking-widest mt-1 scale-90 relative z-10 truncate max-w-[45px]">
                  {node.name.split(' ')[0]}
                </span>
              </div>
            </div>
          );
        })}

        {/* Telemetry HUD Labels */}
        <div className="absolute top-4 left-4 font-mono text-[9px] text-gray-600 pointer-events-none">
          SYSTEM: RESOURCE_GRID_NODE_DIAGRAM // CONNECTED
        </div>
      </div>

      {/* Right Area: Dynamic Inspect Card */}
      <div className="w-full xl:w-96 rounded-xl border border-white/5 bg-slate-950/40 p-5 flex flex-col justify-between min-h-[350px] relative overflow-hidden">
        <div className="absolute inset-0 cyber-grid opacity-10 pointer-events-none" />

        <AnimatePresence mode="wait">
          {selectedNode && (
            <motion.div
              key={selectedNode.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Header */}
              <div className="pb-3 border-b border-white/5 flex justify-between items-center">
                <div>
                  <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest block mb-0.5">
                    Resource Diagnostics
                  </span>
                  <h3 className="text-lg font-bold text-white leading-tight">
                    {selectedNode.name}
                  </h3>
                </div>
                <span className="text-[10px] font-mono text-neon-cyan uppercase">STATUS: active</span>
              </div>

              {/* Workers & Vehicles Stats Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 p-3 rounded-lg flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-neon-cyan/15 flex items-center justify-center">
                    <span className="text-xs text-neon-cyan font-bold">W</span>
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-gray-500 block leading-none mb-1">Personnel</span>
                    <span className="text-base font-extrabold text-white font-mono leading-none">{selectedNode.workers}</span>
                  </div>
                </div>

                <div className="bg-white/5 p-3 rounded-lg flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-neon-purple/15 flex items-center justify-center">
                    <Truck className="w-4 h-4 text-neon-purple" />
                  </div>
                  <div>
                    <span className="text-[9px] font-mono text-gray-500 block leading-none mb-1">Fleets</span>
                    <span className="text-base font-extrabold text-white font-mono leading-none">{selectedNode.vehicles}</span>
                  </div>
                </div>
              </div>

              {/* Tasks List */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 font-mono text-[9px] text-gray-500 uppercase tracking-wider">
                  <ListTodo className="w-3.5 h-3.5" />
                  <span>Current Task Allocations ({selectedNode.activeTasks.length})</span>
                </div>
                <div className="space-y-1.5">
                  {selectedNode.activeTasks.map((task, idx) => (
                    <div key={idx} className="text-xs text-gray-300 font-light px-3 py-2 bg-white/5 border border-white/5 rounded-lg flex items-center justify-between">
                      <span className="truncate">{task}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-neon-green" />
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Recommendation Box */}
              <div className="space-y-2">
                <div className="flex items-center gap-1.5 font-mono text-[9px] text-neon-cyan uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-neon-cyan animate-pulse" />
                  <span>AI Deployment Directive</span>
                </div>
                <div className="p-3.5 rounded-lg border border-neon-cyan/20 bg-neon-cyan/5 text-xs text-gray-300 font-light leading-relaxed">
                  {selectedNode.recommendation}
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
};
