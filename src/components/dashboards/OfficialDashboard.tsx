import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, LogOut } from 'lucide-react';

// Floating Nav
import { FloatingNav, type TabType } from '../layout/FloatingNav';

// Dashboards
import { CommandCenter } from './CommandCenter';
import { LiveOperations } from './LiveOperations';
import { AIIntelligence } from './AIIntelligence';
import { ResourceControl } from './ResourceControl';
import { DigitalTwin } from './DigitalTwin';
import { Sustainability } from './Sustainability';
import { AIAssistant } from './AIAssistant';
import { ExecutiveOverview } from './ExecutiveOverview';

interface OfficialDashboardProps {
  onLogout: () => void;
}

export const OfficialDashboard: React.FC<OfficialDashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [timeStr, setTimeStr] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeStr(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const getTabHeading = () => {
    switch (activeTab) {
      case 'home': return 'AI Command Center';
      case 'operations': return 'Live City Operations Room';
      case 'ai': return 'AI Intelligence Portal';
      case 'resources': return 'Resource Control Network';
      case 'twin': return 'Holographic Digital Twin';
      case 'sustainability': return 'Environmental Diagnostics';
      case 'assistant': return 'Operational AI Assistant';
      case 'executive': return 'Executive Command Briefing';
    }
  };

  return (
    <div className="min-h-screen bg-[#030712] relative overflow-hidden select-none flex flex-col justify-between pb-28">
      
      {/* Global Header */}
      <header className="w-full px-6 py-4 border-b border-white/5 bg-slate-950/40 backdrop-blur-xl z-30 flex items-center justify-between">
        
        {/* Left Side */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-neon-blue to-neon-purple p-[1px] flex items-center justify-center shadow-lg shadow-neon-cyan/15">
              <div className="w-full h-full rounded-[7px] bg-[#090d1f] flex items-center justify-center">
                <Cpu className="w-4 h-4 text-neon-cyan animate-pulse" />
              </div>
            </div>
            <span className="font-bold tracking-tight text-white text-base">
              City<span className="bg-gradient-to-r from-neon-cyan to-neon-purple bg-clip-text text-transparent">Mind AI</span>
            </span>
          </div>

          <div className="hidden md:flex flex-col border-l border-white/10 pl-6 py-0.5">
            <span className="text-sm font-extrabold text-white tracking-tight leading-none">
              {getTabHeading()}
            </span>
            <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest mt-1">
              Official Dashboard // ONLINE
            </span>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4 font-mono text-xs">
          <div className="hidden lg:flex items-center gap-1.5 border border-green-500/20 bg-green-500/5 px-2.5 py-1.5 rounded-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-ping" />
            <span className="text-[9px] text-neon-green font-bold">ALL SYSTEMS NOMINAL</span>
          </div>

          <div className="hidden sm:block text-right px-3 border-r border-white/10">
            <span className="text-[9px] text-gray-500 block leading-none">Municipal Operations Officer</span>
            <span className="text-[10px] text-neon-cyan font-bold leading-tight mt-0.5 block">SYS_USER: L-09</span>
          </div>

          <div className="px-3 text-gray-300 font-bold tracking-wider">
            {timeStr}
          </div>

          <button
            onClick={onLogout}
            className="p-2 border border-white/5 hover:border-red-500/20 bg-white/5 hover:bg-red-500/10 text-gray-400 hover:text-red-400 rounded-lg transition-colors cursor-pointer"
            title="Log Out"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 z-20 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            {activeTab === 'home' && <CommandCenter />}
            {activeTab === 'operations' && <LiveOperations />}
            {activeTab === 'ai' && <AIIntelligence />}
            {activeTab === 'resources' && <ResourceControl />}
            {activeTab === 'twin' && <DigitalTwin />}
            {activeTab === 'sustainability' && <Sustainability />}
            {activeTab === 'assistant' && <AIAssistant />}
            {activeTab === 'executive' && <ExecutiveOverview />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Floating Navigation */}
      <FloatingNav activeTab={activeTab} onChangeTab={setActiveTab} />

    </div>
  );
};
