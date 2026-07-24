import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, X, Sparkles } from 'lucide-react';
import { insightsList } from '../data/mockData';

export const FloatingAIInsights: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Initial delay before first insight
    const initialTimeout = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    const interval = setInterval(() => {
      setIsVisible(false);
      
      // Delay before showing the next one to allow fade-out
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % insightsList.length);
        setIsVisible(true);
      }, 500);

    }, 10000); // Trigger cycle every 10 seconds

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-40 max-w-sm w-full px-4 md:px-0">
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full glass-card border border-neon-cyan/30 rounded-xl p-4 flex gap-3 shadow-lg shadow-neon-cyan/5 bg-[#0a0f24]/90 backdrop-blur-xl relative"
          >
            {/* Top glowing laser line */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-neon-cyan to-neon-purple" />

            {/* Glowing Icon */}
            <div className="w-9 h-9 rounded-lg bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center flex-shrink-0 mt-0.5">
              <Cpu className="w-5 h-5 text-neon-cyan animate-pulse" />
            </div>

            {/* Text details */}
            <div className="flex-1 flex flex-col justify-center">
              <div className="flex items-center gap-1.5 mb-1">
                <Sparkles className="w-3.5 h-3.5 text-neon-cyan" />
                <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-neon-cyan">
                  AI Real-Time Insight
                </span>
              </div>
              <p className="text-xs text-gray-200 font-light leading-relaxed font-sans">
                {insightsList[currentIndex]}
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={() => setIsVisible(false)}
              className="text-gray-500 hover:text-white cursor-pointer self-start p-1 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
