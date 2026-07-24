import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  KeyRound, Users, ShieldAlert, Cpu, 
  Database, Activity 
} from 'lucide-react';
import { AreaChart, Area, ResponsiveContainer, XAxis, YAxis, CartesianGrid } from 'recharts';
import { 
  initialUsersList, type PortalUser, 
  initialAuditLogs, type AuditLog, aiModelStats 
} from '../../data/mockData';

interface AdminDashboardProps {
  onLogout: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onLogout }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'users' | 'ai' | 'security' | 'database'>('overview');
  
  // Dynamic State
  const [users, setUsers] = useState<PortalUser[]>(initialUsersList);
  const [logs, setLogs] = useState<AuditLog[]>(initialAuditLogs);
  
  // Server Health Simulation
  const [cpu, setCpu] = useState(24);
  const [ram, setRam] = useState(62);
  const [activeSessions, setActiveSessions] = useState(148);

  // Model Training Simulation
  const [training, setTraining] = useState(false);
  const [trainProgress, setTrainProgress] = useState(0);
  const [modelAccuracy, setModelAccuracy] = useState(aiModelStats.accuracy);

  // Backup State
  const [backupStatus, setBackupStatus] = useState<'idle' | 'backing_up' | 'done'>('idle');

  useEffect(() => {
    const interval = setInterval(() => {
      // Fluctuate stats
      setCpu(Math.round(20 + Math.random() * 15));
      setRam(Math.round(60 + Math.random() * 4));
      setActiveSessions(prev => prev + (Math.random() > 0.5 ? 1 : -1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const handleTrainModel = () => {
    setTraining(true);
    setTrainProgress(0);
    
    const interval = setInterval(() => {
      setTrainProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTraining(false);
          setModelAccuracy(96.4); // Accuracy increased after training
          
          // Add to log
          const now = new Date();
          const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
          const newLog: AuditLog = {
            time: timeStr,
            event: 'AI Model v4.2.2-prod training completed. Deployed to production.',
            user: 'admin@citymind.ai',
            ip: '192.168.1.104',
            severity: 'medium'
          };
          setLogs(prevLogs => [newLog, ...prevLogs]);
          return 100;
        }
        return prev + 10;
      });
    }, 400);
  };

  const handleSuspendUser = (id: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === id) {
        const nextStatus = u.status === 'Suspended' ? 'Active' : 'Suspended';
        
        // Log action
        const now = new Date();
        const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
        const newLog: AuditLog = {
          time: timeStr,
          event: `User ${u.name} status shifted to: ${nextStatus}`,
          user: 'admin@citymind.ai',
          ip: '192.168.1.104',
          severity: 'medium'
        };
        setLogs(prevLogs => [newLog, ...prevLogs]);

        return { ...u, status: nextStatus };
      }
      return u;
    }));
  };

  const handleApproveOfficial = (id: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === id) {
        // Log action
        const now = new Date();
        const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
        const newLog: AuditLog = {
          time: timeStr,
          event: `Official authorization request APPROVED: ${u.name}`,
          user: 'admin@citymind.ai',
          ip: '192.168.1.104',
          severity: 'high'
        };
        setLogs(prevLogs => [newLog, ...prevLogs]);

        return { ...u, status: 'Active' };
      }
      return u;
    }));
  };

  const handleBackup = () => {
    setBackupStatus('backing_up');
    setTimeout(() => {
      setBackupStatus('done');
      
      // Log action
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}:${String(now.getSeconds()).padStart(2, '0')}`;
      const newLog: AuditLog = {
        time: timeStr,
        event: 'Database full snapshot successfully committed to cold storage container',
        user: 'admin@citymind.ai',
        ip: '192.168.1.104',
        severity: 'medium'
      };
      setLogs(prevLogs => [newLog, ...prevLogs]);

      setTimeout(() => setBackupStatus('idle'), 3000);
    }, 2000);
  };

  // System chart mock
  const serverUsageData = [
    { time: '12:00', load: cpu - 5 },
    { time: '14:00', load: cpu + 8 },
    { time: '16:00', load: cpu - 2 },
    { time: '18:00', load: cpu + 4 },
    { time: '20:00', load: cpu }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-mono select-none">
      
      {/* Top Header */}
      <header className="bg-slate-900/40 border-b border-purple-500/20 px-6 py-4 flex items-center justify-between sticky top-0 z-30 backdrop-blur-xl">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded bg-gradient-to-tr from-purple-600 to-amber-500 p-[1px] flex items-center justify-center">
            <div className="w-full h-full bg-slate-950 flex items-center justify-center rounded">
              <KeyRound className="w-4 h-4 text-amber-500 animate-pulse" />
            </div>
          </div>
          <span className="font-extrabold tracking-tight text-white">
            CityMind <span className="text-amber-500">Super Admin Console</span>
          </span>
        </div>

        <div className="flex items-center gap-4 text-xs">
          <div className="text-right border-r border-slate-800 pr-4">
            <span className="text-[10px] text-purple-400 block font-bold">SECURE NODE: R-01</span>
            <span className="text-[10px] text-white block">admin@citymind.ai</span>
          </div>
          <button
            onClick={onLogout}
            className="px-3.5 py-1.5 border border-purple-500/30 hover:border-amber-500/50 text-purple-300 hover:text-amber-400 rounded bg-purple-500/5 hover:bg-amber-500/5 cursor-pointer transition-colors"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Panel grid */}
      <div className="flex-1 w-full max-w-5xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-6">
        
        {/* Navigation Sidebar */}
        <aside className="w-full md:w-52 shrink-0 flex flex-row md:flex-col gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-none">
          {[
            { id: 'overview' as const, label: 'Core Overview', icon: Cpu },
            { id: 'users' as const, label: 'Access Control', icon: Users },
            { id: 'ai' as const, label: 'AI Model Center', icon: Activity },
            { id: 'security' as const, label: 'Audit Records', icon: ShieldAlert },
            { id: 'database' as const, label: 'Data Registry', icon: Database },
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2.5 px-4 py-3 rounded text-xs font-semibold cursor-pointer select-none transition-all flex-shrink-0 text-left border ${
                  isActive 
                    ? 'border-amber-500/40 bg-amber-500/10 text-amber-400 shadow-[0_0_10px_rgba(217,119,6,0.15)] font-bold' 
                    : 'border-slate-800 text-slate-500 hover:text-slate-300 hover:border-slate-700'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </aside>

        {/* Dashboard Shell content */}
        <main className="flex-1 bg-slate-900/20 border border-slate-800 rounded-lg p-6 min-h-[450px]">
          <AnimatePresence mode="wait">
            
            {/* OVERVIEW VIEW */}
            {activeTab === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-6"
              >
                <div className="pb-3 border-b border-slate-800">
                  <h2 className="text-sm font-bold text-amber-500 uppercase">System Status Overview</h2>
                  <span className="text-[9px] text-slate-500">Core Telemetry & Server Nodes logs</span>
                </div>

                {/* Telemetry stats widgets */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-slate-900 border border-slate-800 p-4 rounded text-center">
                    <span className="text-[9px] text-slate-500 block">CPU LOAD</span>
                    <span className="text-2xl font-black text-white mt-1 block">{cpu}%</span>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-4 rounded text-center">
                    <span className="text-[9px] text-slate-500 block">RAM ALLOCATION</span>
                    <span className="text-2xl font-black text-white mt-1 block">{ram}%</span>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-4 rounded text-center">
                    <span className="text-[9px] text-slate-500 block">ACTIVE SESSIONS</span>
                    <span className="text-2xl font-black text-white mt-1 block">{activeSessions}</span>
                  </div>
                </div>

                {/* Accuracy widget */}
                <div className="p-4 border border-purple-500/20 bg-purple-500/5 rounded flex justify-between items-center">
                  <div className="space-y-1">
                    <span className="text-[9px] text-purple-400 block font-bold">MODEL VERSION: {aiModelStats.version}</span>
                    <h3 className="text-xs font-bold text-white uppercase">Neural Prediction Confidence</h3>
                  </div>
                  <span className="text-xl font-bold text-purple-400">{modelAccuracy}%</span>
                </div>

                {/* CPU line graph */}
                <div className="h-44 w-full bg-slate-900/30 border border-slate-800 rounded p-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={serverUsageData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                      <CartesianGrid stroke="rgba(255,255,255,0.03)" vertical={false} />
                      <XAxis dataKey="time" stroke="#4b5563" fontSize={9} />
                      <YAxis stroke="#4b5563" fontSize={9} />
                      <Area type="monotone" dataKey="load" stroke="#8b5cf6" strokeWidth={1} fillOpacity={0.05} fill="#8b5cf6" />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </motion.div>
            )}

            {/* USERS VIEW */}
            {activeTab === 'users' && (
              <motion.div
                key="users"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-6"
              >
                <div className="pb-3 border-b border-slate-800 flex justify-between items-center">
                  <div>
                    <h2 className="text-sm font-bold text-amber-500 uppercase">User Accounts Access Control</h2>
                    <span className="text-[9px] text-slate-500">Approve Officials and manage user credentials</span>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-xs text-left border-collapse border border-slate-800">
                    <thead>
                      <tr className="bg-slate-900 border-b border-slate-800 font-bold text-slate-400 text-[10px]">
                        <th className="p-3">NAME</th>
                        <th className="p-3">ROLE</th>
                        <th className="p-3">STATUS</th>
                        <th className="p-3 text-right">ACTION</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id} className="border-b border-slate-800 hover:bg-slate-900/20">
                          <td className="p-3">
                            <span className="text-white block font-medium">{user.name}</span>
                            <span className="text-[9px] text-slate-500 block font-light">{user.email}</span>
                          </td>
                          <td className="p-3 capitalize">{user.role}</td>
                          <td className="p-3">
                            <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${
                              user.status === 'Active' 
                                ? 'border border-green-500/30 text-green-400 bg-green-500/5' 
                                : user.status === 'Suspended'
                                ? 'border border-red-500/30 text-red-400 bg-red-500/5'
                                : 'border border-amber-500/30 text-amber-400 bg-amber-500/5'
                            }`}>
                              {user.status}
                            </span>
                          </td>
                          <td className="p-3 text-right space-x-2">
                            {user.status === 'Pending Approval' && (
                              <button
                                onClick={() => handleApproveOfficial(user.id)}
                                className="px-2 py-1 bg-green-500/10 hover:bg-green-500 text-green-400 hover:text-black border border-green-500/30 rounded text-[9px] cursor-pointer"
                              >
                                Approve
                              </button>
                            )}
                            <button
                              onClick={() => handleSuspendUser(user.id)}
                              className={`px-2 py-1 rounded text-[9px] border cursor-pointer ${
                                user.status === 'Suspended'
                                  ? 'bg-amber-500/10 hover:bg-amber-500 text-amber-400 hover:text-black border-amber-500/30'
                                  : 'bg-red-500/10 hover:bg-red-500 text-red-400 hover:text-white border-red-500/30'
                              }`}
                            >
                              {user.status === 'Suspended' ? 'Unsuspend' : 'Suspend'}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            )}

            {/* AI MODEL CENTER VIEW */}
            {activeTab === 'ai' && (
              <motion.div
                key="ai"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-6"
              >
                <div className="pb-3 border-b border-slate-800">
                  <h2 className="text-sm font-bold text-amber-500 uppercase">AI Neural Core Management</h2>
                  <span className="text-[9px] text-slate-500">Train models, deploy weights, monitor accuracy</span>
                </div>

                <div className="p-5 border border-slate-800 bg-slate-900/10 rounded-lg space-y-4">
                  <div className="flex justify-between items-center text-xs">
                    <div>
                      <span className="text-[10px] text-purple-400 block font-bold">MODEL RUNTIME</span>
                      <h4 className="text-white font-bold uppercase">{aiModelStats.version}</h4>
                    </div>
                    <button
                      onClick={handleTrainModel}
                      disabled={training}
                      className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded font-bold cursor-pointer text-xs"
                    >
                      {training ? 'Training Model...' : 'Train v4.2.2 Model'}
                    </button>
                  </div>

                  {training && (
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[9px] text-slate-400">
                        <span>Dataset Backprop Loop: {trainProgress}%</span>
                        <span className="animate-pulse">Loss: 0.015</span>
                      </div>
                      <div className="w-full bg-slate-800 h-1.5 rounded overflow-hidden">
                        <div 
                          className="h-full bg-purple-500"
                          style={{ width: `${trainProgress}%`, transition: 'width 0.4s ease-out' }}
                        />
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4 text-[10px] text-slate-500 font-mono pt-2 border-t border-slate-800">
                    <div>
                      <span>Dataset Size:</span>
                      <span className="text-white font-bold ml-1">{aiModelStats.datasetSize}</span>
                    </div>
                    <div className="text-right">
                      <span>Uptime:</span>
                      <span className="text-white font-bold ml-1">{aiModelStats.uptime}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* SECURITY AUDIT LOG VIEW */}
            {activeTab === 'security' && (
              <motion.div
                key="security"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-6"
              >
                <div className="pb-3 border-b border-slate-800">
                  <h2 className="text-sm font-bold text-amber-500 uppercase">Security Center Audit Logs</h2>
                  <span className="text-[9px] text-slate-500">Flashing ledger of admin actions and grid anomalies</span>
                </div>

                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                  {logs.map((log, idx) => (
                    <div key={idx} className="p-3 border border-slate-800 bg-slate-900/10 rounded flex justify-between gap-4 text-[10px]">
                      <div className="space-y-1">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${
                            log.severity === 'high' ? 'bg-red-500 animate-pulse' : log.severity === 'medium' ? 'bg-amber-500' : 'bg-green-500'
                          }`} />
                          <span className="text-white font-semibold">{log.event}</span>
                        </div>
                        <span className="text-slate-500 block leading-none">{log.user} // ip: {log.ip}</span>
                      </div>
                      <span className="text-slate-500 font-bold shrink-0">{log.time}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            {/* DATABASE VIEW */}
            {activeTab === 'database' && (
              <motion.div
                key="database"
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                className="space-y-6"
              >
                <div className="pb-3 border-b border-slate-800">
                  <h2 className="text-sm font-bold text-amber-500 uppercase">Data Registry & Maintenance</h2>
                  <span className="text-[9px] text-slate-500">Flush schemas, restore snapshots, export tables</span>
                </div>

                <div className="space-y-4 font-mono text-xs">
                  {/* Backup database trigger */}
                  <div className="p-4 border border-slate-800 bg-slate-900/10 rounded-lg flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-bold leading-tight uppercase">Database Snapshot</h4>
                      <p className="text-[9px] text-slate-500 mt-0.5">Commit current schema and tables to cold container storage.</p>
                    </div>

                    <button
                      onClick={handleBackup}
                      disabled={backupStatus === 'backing_up'}
                      className="px-3.5 py-2 border border-amber-500/40 hover:border-amber-500 bg-amber-500/5 hover:bg-amber-500/10 text-amber-400 rounded cursor-pointer transition-colors"
                    >
                      {backupStatus === 'backing_up' ? (
                        <span>Dumping SQL...</span>
                      ) : backupStatus === 'done' ? (
                        <span className="text-green-400">Snapshot Saved</span>
                      ) : (
                        <span>Snapshot Backup</span>
                      )}
                    </button>
                  </div>

                  {/* Settings summary */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800 text-[10px] text-slate-500">
                    <div className="space-y-1">
                      <span>STORAGE USAGE: 2.12 / 10 GB</span>
                      <div className="w-full bg-slate-800 h-1 rounded overflow-hidden">
                        <div className="h-full bg-amber-500 w-[21%]" />
                      </div>
                    </div>

                    <div className="space-y-1 text-right">
                      <span>DATABASE PORT: 5432 (Postgres)</span>
                      <span className="text-green-500 block font-bold mt-0.5">● SECURE CONNECTION ONLINE</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </main>

      </div>
    </div>
  );
};
