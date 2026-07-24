import React, { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Activity } from 'lucide-react';
import { SmartCityMap } from '../SmartCityMap';
import { initialAlertsList } from '../../data/mockData';

interface OperationEvent {
  id: string;
  time: string;
  desc: string;
  type: 'info' | 'warn' | 'success';
}

const mockTimeline: OperationEvent[] = [
  { id: '1', time: '20:45', desc: 'AI rescheduled Sanitation Depot truck #12 route.', type: 'info' },
  { id: '2', time: '20:42', desc: 'Water leak alarm triggered subway Sector 2 weld team.', type: 'warn' },
  { id: '3', time: '20:30', desc: 'Congestion spike Tech Park Expressway resolved.', type: 'success' },
  { id: '4', time: '20:15', desc: 'Carbon filtration fan active central hub.', type: 'success' },
  { id: '5', time: '20:00', desc: 'Smart lights system activated Sector A.', type: 'info' }
];

export const LiveOperations: React.FC = () => {
  const [incidents, setIncidents] = useState(initialAlertsList);
  const [timeline, setTimeline] = useState<OperationEvent[]>(mockTimeline);

  const handleDispatchIncident = (id: string) => {
    setIncidents(prev => prev.map(a => {
      if (a.id === id) {
        return {
          ...a,
          message: 'Direct action: Dispatch authorized. Triage response crew routing to destination.',
          type: 'assigned' as const,
          title: 'Dispatch Commenced'
        };
      }
      return a;
    }));

    const now = new Date();
    const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
    const targetIncident = incidents.find(a => a.id === id);
    if (targetIncident) {
      const newEvent: OperationEvent = {
        id: String(Math.random()),
        time: timeStr,
        desc: `Officer authorized dispatch for ticket: ${targetIncident.title}`,
        type: 'success'
      };
      setTimeline(prev => [newEvent, ...prev.slice(0, 4)]);
    }

    setTimeout(() => {
      setIncidents(prev => prev.filter(a => a.id !== id));
    }, 2200);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      // Simulate live incoming feeds
      const randomSec = Math.floor(Math.random() * 5) + 1;
      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      
      const newEvent: OperationEvent = {
        id: String(Math.random()),
        time: timeStr,
        desc: `AI sensory telemetry scan Sector ${String.fromCharCode(65 + Math.floor(Math.random() * 5))}-${randomSec} complete. No structural failure detected.`,
        type: 'info'
      };
      
      setTimeline(prev => [newEvent, ...prev.slice(0, 4)]);
    }, 8000);
    return () => clearInterval(interval);
  }, [incidents]);

  return (
    <div className="flex flex-col gap-6 w-full select-none">
      
      {/* 3-Column Layout: Feed - Map - Recommendations */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        
        {/* Left Side: Live Incident Feed */}
        <div className="glass-card p-5 rounded-2xl border border-white/5 bg-slate-900/10 flex flex-col h-[550px]">
          <div className="mb-4">
            <h3 className="text-sm font-semibold tracking-tight text-white uppercase font-mono text-gray-400">Telemetry Alert Log</h3>
            <p className="text-[10px] text-gray-500">Live incoming ticket triggers</p>
          </div>

          <div className="flex-1 overflow-y-auto space-y-3 pr-1 scrollbar-thin">
            {incidents.map((incident) => {
              return (
                <div
                  key={incident.id}
                  className={`p-3 rounded-xl border border-white/5 bg-[#0a0f24]/60 flex flex-col gap-1.5`}
                >
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] font-mono text-neon-cyan uppercase font-bold tracking-wider">
                      {incident.title}
                    </span>
                    <span className="text-[9px] font-mono text-gray-500">{incident.time}</span>
                  </div>
                  <p className="text-[10px] text-gray-300 font-light leading-relaxed">
                    {incident.message}
                  </p>

                  {incident.type !== 'assigned' && (
                    <button
                      onClick={() => handleDispatchIncident(incident.id)}
                      className="mt-1 w-full py-1 text-[9px] font-mono font-bold bg-neon-cyan/15 hover:bg-neon-cyan/25 border border-neon-cyan/35 text-neon-cyan rounded cursor-pointer transition-colors"
                    >
                      Authorize Dispatch
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Center Workspace: Digital Twin Map */}
        <div className="xl:col-span-2 flex flex-col h-[550px]">
          <SmartCityMap />
        </div>

        {/* Right Side: Live AI Recommendations */}
        <div className="glass-card p-5 rounded-2xl border border-white/5 bg-slate-900/10 flex flex-col h-[550px]">
          <div className="mb-4">
            <h3 className="text-sm font-semibold tracking-tight text-white uppercase font-mono text-gray-400">AI Resource Directives</h3>
            <p className="text-[10px] text-gray-500">Recommended dispatches</p>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto pr-1">
            {/* Directives Cards */}
            {[
              {
                title: 'Sanitation Optimization',
                body: 'Reroute truck #04 to Civic Center Plaza to clear the solid waste anomaly before peak shopping hours.',
                priority: 'High',
                color: 'border-neon-cyan/20 bg-neon-cyan/5 text-neon-cyan'
              },
              {
                title: 'Hydraulic Maintenance',
                body: 'Pressure drop at Subway Line A conduit requires welding crew isolation by 22:30.',
                priority: 'Urgent',
                color: 'border-neon-orange/20 bg-neon-orange/5 text-neon-orange'
              },
              {
                title: 'Traffic Re-phasing',
                body: 'Traffic load on Tech Park East is rising. Shift signal intervals by +15s green wave.',
                priority: 'Active',
                color: 'border-neon-blue/20 bg-neon-blue/5 text-neon-blue'
              }
            ].map((rec, i) => (
              <div key={i} className={`p-4 rounded-xl border flex flex-col gap-2 relative ${rec.color}`}>
                <div className="flex justify-between items-center font-mono text-[9px] uppercase font-bold">
                  <span>{rec.title}</span>
                  <span className="px-2 py-0.5 rounded bg-black/40 border border-white/5">{rec.priority}</span>
                </div>
                <p className="text-[11px] text-gray-300 font-light leading-relaxed">
                  {rec.body}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom Timeline: Ticker of City Events */}
      <div className="glass-card p-4 rounded-xl border border-white/5 bg-slate-950/80 select-none">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-gray-500 uppercase tracking-widest border-r border-white/10 pr-4 shrink-0">
            <Activity className="w-3.5 h-3.5 text-neon-cyan animate-pulse" />
            <span>Operational Log Feed</span>
          </div>

          {/* Scrolling timeline content */}
          <div className="flex-1 overflow-hidden relative h-5">
            <div className="flex gap-8 items-center animate-[marquee_20s_linear_infinite] whitespace-nowrap">
              <AnimatePresence mode="popLayout">
                {timeline.map((event) => (
                  <span key={event.id} className="inline-flex items-center gap-2 text-[10px] font-mono">
                    <span className="text-neon-cyan">[{event.time}]</span>
                    <span className="text-gray-300 font-light">{event.desc}</span>
                    <span className="text-gray-600 font-light">|</span>
                  </span>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};
