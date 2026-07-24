import React from 'react';
import { motion } from 'framer-motion';
import { Heart, AlertCircle, CheckCircle2, AlertTriangle, Bell, Compass } from 'lucide-react';

interface KPIProps {
  role: 'citizen' | 'official' | 'admin';
}

export const KPICards: React.FC<KPIProps> = ({ role }) => {
  const cards = [
    {
      title: 'City Health Score',
      value: '88/100',
      change: '+1.2% this week',
      icon: Heart,
      color: 'text-neon-cyan',
      glow: 'shadow-neon-cyan/5 border-neon-cyan/20',
      bgGlow: 'bg-neon-cyan/5',
    },
    {
      title: 'Active Issues',
      value: '248',
      change: '-12 since yesterday',
      icon: AlertCircle,
      color: 'text-neon-orange',
      glow: 'shadow-neon-orange/5 border-neon-orange/20',
      bgGlow: 'bg-neon-orange/5',
    },
    {
      title: 'Resolved Today',
      value: '189',
      change: '94% success rate',
      icon: CheckCircle2,
      color: 'text-neon-green',
      glow: 'shadow-neon-green/5 border-neon-green/20',
      bgGlow: 'bg-neon-green/5',
    },
    {
      title: 'High Risk Zones',
      value: '7',
      change: '2 under dispatch',
      icon: AlertTriangle,
      color: 'text-neon-red',
      glow: 'shadow-neon-red/5 border-neon-red/20',
      bgGlow: 'bg-neon-red/5',
    },
    {
      title: 'AI Alerts',
      value: '12',
      change: '5 critical triggers',
      icon: Bell,
      color: 'text-neon-purple',
      glow: 'shadow-neon-purple/5 border-neon-purple/20',
      bgGlow: 'bg-neon-purple/5',
    },
    {
      title: 'Sustainability Score',
      value: '81%',
      change: '+3.5% this month',
      icon: Compass,
      color: 'text-neon-cyan',
      glow: 'shadow-neon-cyan/5 border-neon-cyan/20',
      bgGlow: 'bg-neon-cyan/5',
    },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 15 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } 
    }
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="grid grid-cols-2 lg:grid-cols-6 gap-4 w-full"
    >
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={idx}
            variants={item}
            className={`glass-card p-4 rounded-xl border flex flex-col justify-between hover:border-white/20 transition-all duration-300 relative overflow-hidden group select-none ${card.glow} ${card.bgGlow}`}
          >
            {/* Ambient inner glow */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-mono font-medium text-gray-500 uppercase tracking-wider leading-none">
                {card.title}
              </span>
              <Icon className={`w-4 h-4 ${card.color} opacity-80 group-hover:scale-110 transition-transform`} />
            </div>

            <div>
              <div className="text-xl md:text-2xl font-bold text-white tracking-tight leading-none mb-1">
                {card.value}
              </div>
              <div className="text-[10px] font-mono text-gray-400 font-light tracking-wide leading-none">
                {card.change}
              </div>
            </div>
            
            {/* Visual Indicator of Role permission for admins */}
            {role === 'admin' && (
              <div className="absolute top-1.5 left-1.5 w-1 h-1 rounded-full bg-neon-cyan animate-ping" />
            )}
          </motion.div>
        );
      })}
    </motion.div>
  );
};
