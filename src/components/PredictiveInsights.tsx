import React from 'react';
import { motion } from 'framer-motion';
import { predictionsList } from '../data/mockData';

const predictions = predictionsList;

export const PredictiveInsights: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 w-full select-none">
      {predictions.map((pred) => {
        const Icon = pred.icon;
        return (
          <motion.div
            key={pred.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ y: -2 }}
            className={`glass-card p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden group flex flex-col justify-between min-h-[190px] ${pred.borderColor} ${pred.glowColor}`}
          >
            {/* Corner hover glow */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            {/* Header info */}
            <div className="flex justify-between items-start mb-4">
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-wider block">
                PREDICTIVE CORE
              </span>
              <Icon className={`w-4 h-4 ${pred.color} opacity-80`} />
            </div>

            {/* Risk Gauge */}
            <div className="flex items-baseline gap-2 mb-3">
              <span className="text-3xl font-extrabold text-white tracking-tight">
                {pred.risk}%
              </span>
              <span className="text-[10px] font-mono text-red-400 font-bold uppercase">
                Risk Rating
              </span>
            </div>

            {/* Details */}
            <div className="space-y-3 flex-1 flex flex-col justify-end">
              <div>
                <span className="text-[9px] font-mono text-gray-500 block">MITIGATION ACTION</span>
                <p className="text-xs text-gray-300 font-light leading-relaxed truncate group-hover:whitespace-normal group-hover:overflow-visible">
                  {pred.action}
                </p>
              </div>
              <div className="border-t border-white/5 pt-2 flex items-center justify-between text-[9px] font-mono text-gray-500">
                <span>Model Confidence</span>
                <span className={`${pred.color} font-bold`}>{pred.confidence}% Accuracy</span>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
