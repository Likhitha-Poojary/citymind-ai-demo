import React from 'react';
import { motion } from 'framer-motion';
import { 
  Home, Activity, Brain, Network, 
  Box, Leaf, MessageSquare, Briefcase 
} from 'lucide-react';

export type TabType = 
  | 'home' 
  | 'operations' 
  | 'ai' 
  | 'resources' 
  | 'twin' 
  | 'sustainability' 
  | 'assistant' 
  | 'executive';

interface FloatingNavProps {
  activeTab: TabType;
  onChangeTab: (tab: TabType) => void;
}

export const FloatingNav: React.FC<FloatingNavProps> = ({ activeTab, onChangeTab }) => {
  const menuItems = [
    { id: 'home' as const, label: 'Home', icon: Home, color: 'text-neon-cyan' },
    { id: 'operations' as const, label: 'Operations', icon: Activity, color: 'text-neon-blue' },
    { id: 'ai' as const, label: 'AI Core', icon: Brain, color: 'text-neon-purple' },
    { id: 'resources' as const, label: 'Resources', icon: Network, color: 'text-neon-green' },
    { id: 'twin' as const, label: 'Digital Twin', icon: Box, color: 'text-neon-cyan' },
    { id: 'sustainability' as const, label: 'Eco Metrics', icon: Leaf, color: 'text-neon-green' },
    { id: 'assistant' as const, label: 'Assistant', icon: MessageSquare, color: 'text-neon-purple' },
    { id: 'executive' as const, label: 'Executive', icon: Briefcase, color: 'text-neon-orange' },
  ];

  return (
    <div className="fixed bottom-6 inset-x-0 flex justify-center z-50 px-4">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="glass-card px-4 py-2.5 rounded-2xl flex items-center gap-1 border border-white/10 shadow-[0_12px_40px_rgba(0,0,0,0.6)] backdrop-blur-2xl bg-slate-950/80 max-w-full overflow-x-auto scrollbar-none"
      >
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onChangeTab(item.id)}
              className="relative px-3.5 py-2.5 rounded-xl font-mono text-[10px] flex flex-col items-center gap-1 cursor-pointer transition-colors group select-none flex-shrink-0"
            >
              {/* Sliding glowing background pill */}
              {isActive && (
                <motion.span
                  layoutId="activeNavIndicator"
                  className="absolute inset-0 bg-white/5 border border-white/10 rounded-xl z-0 shadow-inner shadow-white/5"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}

              {/* Icon Frame */}
              <div className="relative z-10">
                <Icon 
                  className={`w-4 h-4 transition-all duration-300 ${
                    isActive 
                      ? `${item.color} scale-110 drop-shadow-[0_0_8px_currentColor]` 
                      : 'text-gray-400 group-hover:text-white group-hover:scale-105'
                  }`} 
                />
              </div>

              {/* Hover Tooltip/Label */}
              <span 
                className={`relative z-10 text-[9px] font-medium tracking-tight transition-colors duration-300 hidden md:inline ${
                  isActive ? 'text-white font-semibold' : 'text-gray-500 group-hover:text-gray-300'
                }`}
              >
                {item.label}
              </span>
              
              {/* Top border neon bar */}
              {isActive && (
                <span className="absolute top-0 inset-x-4 h-[1px] bg-gradient-to-r from-neon-cyan to-neon-purple" />
              )}
            </button>
          );
        })}
      </motion.div>
    </div>
  );
};
