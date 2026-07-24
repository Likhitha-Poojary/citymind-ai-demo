import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, ArrowLeft } from 'lucide-react';
import { rolesData } from '../data/mockData';

interface LoginPageProps {
  onBack: () => void;
  onLogin: (role: 'citizen' | 'official' | 'admin') => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onBack, onLogin }) => {
  const roles = rolesData;

  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center px-6 py-12 cyber-grid overflow-hidden select-none z-10">
      {/* Background Glows */}
      <div className="absolute top-[10%] left-[20%] w-[350px] h-[350px] rounded-full bg-neon-cyan/5 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[20%] w-[450px] h-[450px] rounded-full bg-neon-purple/5 blur-[120px] pointer-events-none" />

      {/* Back Button */}
      <button
        onClick={onBack}
        className="absolute top-8 left-8 text-gray-400 hover:text-white flex items-center gap-2 text-sm font-medium transition-colors cursor-pointer border border-white/5 rounded-lg px-3 py-1.5 hover:bg-white/5"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Portal
      </button>

      {/* Branding */}
      <div className="text-center mb-12 flex flex-col items-center">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-neon-cyan to-neon-purple p-[1.5px] flex items-center justify-center shadow-lg shadow-neon-cyan/20 mb-4">
          <div className="w-full h-full rounded-[10px] bg-[#090d1f] flex items-center justify-center">
            <Cpu className="w-6 h-6 text-neon-cyan animate-pulse" />
          </div>
        </div>
        <h2 className="text-4xl font-extrabold text-white tracking-tight mb-2">Select Command Role</h2>
        <p className="text-gray-400 max-w-md font-light leading-relaxed">
          Log in with zero credentials. Choose your role to initialize the corresponding holographic CityMind AI interface.
        </p>
      </div>

      {/* Role Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl w-full">
        {roles.map((role, idx) => {
          const Icon = role.icon;
          return (
            <motion.div
              key={role.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              onClick={() => onLogin(role.id)}
              className={`glass-card p-8 rounded-2xl border border-white/5 hover:border-neon-cyan/35 cursor-pointer transition-colors relative overflow-hidden group flex flex-col justify-between min-h-[300px] ${role.shadow}`}
            >
              {/* Outer hover border glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-transparent opacity-40" />
              
              <div className="flex justify-between items-start mb-6">
                {/* Glowing Icon Frame */}
                <div className={`p-4 rounded-xl bg-gradient-to-r ${role.color} bg-opacity-10 flex items-center justify-center relative shadow-md`}>
                  <div className="absolute inset-0 rounded-xl bg-black opacity-30" />
                  <Icon className="w-6 h-6 text-white z-10" />
                </div>
                
                {/* Badge Tag */}
                <span className="text-[10px] uppercase font-mono tracking-wider font-semibold border border-white/10 rounded-full px-2.5 py-0.5 text-gray-400 group-hover:text-white group-hover:border-neon-cyan/40 transition-colors">
                  {role.badge}
                </span>
              </div>

              {/* Text Area */}
              <div className="flex-1 flex flex-col justify-end">
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-neon-cyan transition-colors">
                  {role.title}
                </h3>
                <p className="text-sm text-gray-400 font-light leading-relaxed">
                  {role.description}
                </p>
              </div>

              {/* Holographic scanner effect line inside cards */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-neon-cyan to-transparent opacity-0 group-hover:opacity-100 transition-opacity animate-pulse" />
            </motion.div>
          );
        })}
      </div>

      {/* Legal Footer Info */}
      <div className="mt-16 text-center text-xs text-gray-600 font-mono tracking-wide">
        SYSTEM SECURED BY NEURAL CYBERSHIELD PROTOCOLS V4.9 // CONNECTED TO HOST_CITYCORE_01
      </div>
    </div>
  );
};
