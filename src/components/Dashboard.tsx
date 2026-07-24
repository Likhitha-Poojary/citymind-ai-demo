import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, LogOut } from 'lucide-react';

// Floating Nav
import { FloatingNav, type TabType } from './layout/FloatingNav';

// Dashboards
import { CommandCenter } from './dashboards/CommandCenter';
import { LiveOperations } from './dashboards/LiveOperations';
import { AIIntelligence } from './dashboards/AIIntelligence';
import { ResourceControl } from './dashboards/ResourceControl';
import { DigitalTwin } from './dashboards/DigitalTwin';
import { Sustainability } from './dashboards/Sustainability';
import { AIAssistant } from './dashboards/AIAssistant';
import { ExecutiveOverview } from './dashboards/ExecutiveOverview';

interface DashboardProps {
  role: 'citizen' | 'official' | 'admin';
  onLogout: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ role, onLogout }) => {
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

  const getRoleLabel = () => {
    switch (role) {
      case 'admin': return 'Root System Administrator';
      case 'official': return 'Municipal Operations Officer';
      case 'citizen': return 'Civic Portal Access';
    }
  };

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
      
      {/* 1. Global Header */}
      <header className="w-full px-6 py-4 border-b border-white/5 bg-slate-950/40 backdrop-blur-xl z-30 flex items-center justify-between">
        
        {/* Left Side: System Branding */}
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

          {/* Tab indicator heading */}
          <div className="hidden md:flex flex-col border-l border-white/10 pl-6 py-0.5">
            <span className="text-sm font-extrabold text-white tracking-tight leading-none capitalize">
              {getTabHeading()}
            </span>
            <span className="text-[9px] font-mono text-gray-500 uppercase tracking-widest mt-1">
              {activeTab} Feed // live
            </span>
          </div>
        </div>

        {/* Right Side: Telemetry details + Logout */}
        <div className="flex items-center gap-4 font-mono text-xs">
          
          {/* Nominal indicator */}
          <div className="hidden lg:flex items-center gap-1.5 border border-green-500/20 bg-green-500/5 px-2.5 py-1.5 rounded-lg">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-green animate-ping" />
            <span className="text-[9px] text-neon-green font-bold">ALL SYSTEMS NOMINAL</span>
          </div>

          {/* Profile box */}
          <div className="hidden sm:block text-right px-3 border-r border-white/10">
            <span className="text-[9px] text-gray-500 block leading-none">{getRoleLabel()}</span>
            <span className="text-[10px] text-neon-cyan font-bold leading-tight mt-0.5 block">SYS_USER: L-09</span>
          </div>

          {/* Clock */}
          <div className="px-3 text-gray-300 font-bold tracking-wider">
            {timeStr}
          </div>

          {/* Terminate Session */}
          <button
            onClick={onLogout}
            className="p-2 border border-white/5 hover:border-red-500/20 bg-white/5 hover:bg-red-500/10 text-gray-400 hover:text-red-400 rounded-lg transition-colors cursor-pointer"
            title="Terminate Console Session"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* 2. Main Workspace */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 z-20 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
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

      {/* 3. Floating Navigation bar centered at bottom */}
      <FloatingNav activeTab={activeTab} onChangeTab={setActiveTab} />

    </div>
  );
};
