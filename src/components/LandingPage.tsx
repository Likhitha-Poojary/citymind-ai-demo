import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, ArrowRight, Activity, Zap, Shield, Cpu } from 'lucide-react';

interface LandingPageProps {
  onExplore: () => void;
}

// Custom Counter hook for animated numbers
const AnimatedCounter: React.FC<{ value: number; suffix?: string; prefix?: string; duration?: number }> = ({
  value,
  suffix = '',
  prefix = '',
  duration = 2
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = value;
    if (start === end) return;

    let totalMiliseconds = duration * 1000;
    let incrementTime = Math.abs(Math.floor(totalMiliseconds / end));
    if (incrementTime < 10) incrementTime = 10;

    let timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / incrementTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [value, duration]);

  return <span>{prefix}{count.toLocaleString()}{suffix}</span>;
};

export const LandingPage: React.FC<LandingPageProps> = ({ onExplore }) => {
  const [showDemo, setShowDemo] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] }
    }
  };

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden cyber-grid select-none z-10">
      {/* Background glow highlights */}
      <div className="absolute top-0 inset-x-0 h-screen pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] rounded-full bg-neon-cyan/10 blur-[120px]" />
        <div className="absolute top-[20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-neon-purple/10 blur-[150px]" />
        <div className="absolute bottom-[-10%] left-[20%] w-[60%] h-[50%] rounded-full bg-neon-blue/10 blur-[130px]" />
      </div>

      {/* Navigation Bar */}
      <header className="w-full max-w-7xl mx-auto px-6 py-6 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <div className="relative w-9 h-9 rounded-lg bg-gradient-to-tr from-neon-blue via-neon-cyan to-neon-purple p-[1.5px] flex items-center justify-center shadow-lg shadow-neon-cyan/20">
            <div className="w-full h-full rounded-[7px] bg-[#090d1f] flex items-center justify-center">
              <Cpu className="w-4 h-4 text-neon-cyan animate-pulse" />
            </div>
          </div>
          <span className="font-sans font-bold tracking-tight text-xl text-white">
            City<span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">Mind AI</span>
          </span>
        </div>

        <button
          onClick={onExplore}
          className="relative group overflow-hidden rounded-full p-[1.5px] transition-transform duration-300 active:scale-95 cursor-pointer"
        >
          <span className="absolute inset-0 bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full" />
          <span className="relative block px-5 py-2 rounded-full bg-[#0a0f24] hover:bg-transparent transition-all duration-300 text-sm font-medium text-white flex items-center gap-2 group-hover:text-black">
            Access Terminal
            <ArrowRight className="w-4 h-4 text-neon-cyan group-hover:text-black transition-colors" />
          </span>
        </button>
      </header>

      {/* Hero Content */}
      <main className="flex-1 max-w-5xl mx-auto px-6 flex flex-col items-center justify-center text-center z-15 py-12 md:py-20">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Tagline */}
          <motion.div
            variants={itemVariants}
            className="mb-6 px-4 py-1.5 rounded-full border border-neon-cyan/25 bg-neon-cyan/5 text-neon-cyan text-xs font-semibold tracking-wider uppercase flex items-center gap-2 shadow-inner shadow-neon-cyan/10"
          >
            <Activity className="w-3.5 h-3.5 animate-pulse text-neon-cyan" />
            Empowering Next-Gen Smart Municipalities
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl md:text-8xl font-bold tracking-tight text-white mb-6 select-none"
          >
            CityMind{' '}
            <span className="bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple bg-clip-text text-transparent relative">
              AI
              <span className="absolute -bottom-2 left-0 w-full h-[3px] bg-gradient-to-r from-neon-cyan to-neon-purple blur-[1px]" />
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={itemVariants}
            className="text-gray-400 text-lg md:text-2xl max-w-3xl mb-10 leading-relaxed font-light"
          >
            The Autonomous AI Brain for Smarter, Sustainable, and Ultra-Responsive Municipal Infrastructure and Public Services.
          </motion.p>

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 mb-20 z-20"
          >
            <button
              onClick={onExplore}
              className="px-8 py-4 rounded-xl font-medium text-black bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple hover:opacity-95 shadow-lg shadow-neon-blue/20 hover:shadow-neon-cyan/35 transition-all duration-300 transform hover:-translate-y-0.5 active:scale-98 cursor-pointer flex items-center justify-center gap-2 group"
            >
              Explore Dashboard
              <ArrowRight className="w-5 h-5 text-black group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => setShowDemo(true)}
              className="px-8 py-4 rounded-xl font-medium text-white border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer backdrop-blur-md"
            >
              <Play className="w-4 h-4 fill-white" />
              Watch Demo
            </button>
          </motion.div>

          {/* Statistics Grid */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full max-w-4xl px-4 z-10"
          >
            {[
              { label: 'Complaints Processed', value: 2500, suffix: '+', icon: Shield, color: 'text-neon-cyan' },
              { label: 'AI Accuracy Rating', value: 92, suffix: '%', icon: Cpu, color: 'text-neon-purple' },
              { label: 'Faster Resolution Rate', value: 85, suffix: '%', icon: Zap, color: 'text-neon-blue' },
              { label: 'Resource Optimization', value: 40, suffix: '%', icon: Activity, color: 'text-neon-green' }
            ].map((stat, i) => (
              <div
                key={i}
                className="glass-card rounded-2xl p-5 border border-white/5 bg-slate-900/30 flex flex-col justify-between text-left hover:border-neon-cyan/20 transition-colors group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="flex items-center justify-between mb-4">
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  <span className="w-1.5 h-1.5 rounded-full bg-white/20 group-hover:bg-neon-cyan transition-colors" />
                </div>
                <div>
                  <div className="text-2xl md:text-3xl font-bold tracking-tight text-white mb-1">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="text-xs text-gray-500 font-medium uppercase tracking-wider leading-tight">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </main>

      {/* Skyline vector animation */}
      <div className="relative w-full h-40 md:h-64 pointer-events-none overflow-hidden select-none z-0 mt-auto opacity-75">
        <svg
          className="absolute bottom-0 w-full h-full text-slate-900/60"
          viewBox="0 0 1440 250"
          preserveAspectRatio="none"
          fill="currentColor"
        >
          {/* Far Layer Buildings */}
          <path
            opacity="0.3"
            d="M0,250 L0,180 L40,180 L40,210 L80,210 L80,150 L120,150 L120,190 L180,190 L180,120 L240,120 L240,200 L280,200 L280,140 L340,140 L340,220 L400,220 L400,160 L460,160 L460,110 L520,110 L520,190 L580,190 L580,130 L640,130 L640,210 L700,210 L700,150 L780,150 L780,100 L840,100 L840,180 L900,180 L900,140 L960,140 L960,200 L1020,200 L1020,120 L1080,120 L1080,190 L1140,190 L1140,150 L1200,150 L1200,210 L1260,210 L1260,130 L1320,130 L1320,180 L1440,180 L1440,250 Z"
            className="text-slate-900/80 fill-current"
          />
          {/* Mid Layer Buildings with Neon Top outlines */}
          <path
            opacity="0.5"
            d="M0,250 L0,210 L30,210 L30,170 L90,170 L90,200 L140,200 L140,140 L190,140 L190,180 L260,180 L260,130 L310,130 L310,190 L380,190 L380,160 L430,160 L430,210 L480,210 L480,120 L540,120 L540,180 L600,180 L600,150 L660,150 L660,200 L730,200 L730,130 L790,130 L790,170 L860,170 L860,110 L920,110 L920,190 L980,190 L980,140 L1040,140 L1040,180 L1100,180 L1100,150 L1160,150 L1160,210 L1220,210 L1220,160 L1280,160 L1280,200 L1360,200 L1360,140 L1440,140 L1440,250 Z"
            className="text-slate-800/80 fill-current"
          />
          {/* Close Layer Buildings */}
          <path
            opacity="0.8"
            d="M0,250 L0,230 L50,230 L50,190 L110,190 L110,220 L160,220 L160,160 L210,160 L210,210 L280,210 L280,150 L350,150 L350,220 L410,220 L410,180 L470,180 L470,230 L530,230 L530,140 L610,140 L610,210 L680,210 L680,170 L750,170 L750,220 L820,220 L820,130 L900,130 L900,200 L960,200 L960,160 L1020,160 L1020,220 L1110,220 L1110,180 L1180,180 L1180,230 L1250,230 L1250,170 L1310,170 L1310,210 L1440,210 L1440,250 Z"
            className="text-slate-950/90 fill-current"
          />
        </svg>
        {/* Neon horizontal road lasers simulating high-speed connection grid */}
        <div className="absolute bottom-0 w-full h-[2px] bg-gradient-to-r from-neon-cyan via-neon-blue to-neon-purple opacity-70" />
        <div className="absolute bottom-4 w-[200px] h-[1px] bg-neon-cyan/50 blur-[1px] animate-[scanline_3s_linear_infinite]" style={{ left: '-200px' }} />
        <div className="absolute bottom-6 w-[350px] h-[1.5px] bg-neon-purple/50 blur-[1px] animate-[scanline_5s_linear_infinite_reverse]" style={{ right: '-350px' }} />
      </div>

      {/* Demo Video Modal Mockup */}
      <AnimatePresence>
        {showDemo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md px-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl aspect-video rounded-2xl glass-card overflow-hidden border border-neon-cyan/30 flex flex-col justify-center items-center p-6 text-center"
            >
              {/* Close Button */}
              <button
                onClick={() => setShowDemo(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors cursor-pointer text-sm font-semibold tracking-wider uppercase border border-white/10 rounded-lg px-3 py-1.5 hover:bg-white/5"
              >
                Close
              </button>

              <div className="p-8 flex flex-col items-center">
                <div className="w-20 h-20 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 flex items-center justify-center mb-6 animate-pulse">
                  <Cpu className="w-10 h-10 text-neon-cyan" />
                </div>
                <h3 className="text-3xl font-bold tracking-tight text-white mb-2">CityMind AI Platform Overview</h3>
                <p className="text-gray-400 max-w-lg mb-8 font-light text-base leading-relaxed">
                  Initializing holographic playback simulator. CityMind AI integrates computer vision, LLM triage, and predictive traffic optimization.
                </p>

                {/* Simulated UI Player */}
                <div className="relative w-full max-w-md h-32 rounded-xl bg-black/60 border border-white/5 overflow-hidden flex flex-col justify-between p-4">
                  <div className="flex items-center justify-between text-xs font-mono text-neon-cyan">
                    <span>CONNECTING LAYER 04...</span>
                    <span>98.6% BUILT</span>
                  </div>
                  <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                      className="h-full bg-gradient-to-r from-neon-cyan to-neon-purple"
                    />
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono">
                    <span>TARGET: DATASTREAM_CITYCORE.BIN</span>
                    <span>FPS: 60.00</span>
                  </div>
                </div>

                <button
                  onClick={onExplore}
                  className="mt-8 px-6 py-2.5 rounded-lg bg-neon-cyan text-black font-semibold hover:bg-neon-cyan/90 transition-all text-sm cursor-pointer shadow-lg shadow-neon-cyan/20"
                >
                  Skip Demo & Launch Platform
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
