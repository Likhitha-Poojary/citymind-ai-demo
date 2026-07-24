import React from 'react';
import {
  ResponsiveContainer,
  LineChart, Line,
  BarChart, Bar,
  PieChart, Pie, Cell,
  AreaChart, Area,
  ComposedChart,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts';
import {
  complaintTrendData,
  departmentData,
  categoryData,
  monthlyResolutionData,
  trafficPredictionData
} from '../data/mockData';

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 rounded-lg border border-white/10 text-xs font-mono">
        <p className="font-semibold text-white mb-1.5">{label}</p>
        {payload.map((pld: any, idx: number) => (
          <div key={idx} className="flex items-center gap-2 mb-0.5">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: pld.color || pld.fill }} />
            <span className="text-gray-400">{pld.name}:</span>
            <span className="font-bold text-white ml-auto">{pld.value}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export const AnalyticsSection: React.FC = () => {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 w-full select-none">
      {/* 1. Complaint Trend Line Chart */}
      <div className="glass-card p-5 rounded-2xl border border-white/5 bg-slate-900/10 flex flex-col justify-between h-[320px]">
        <div className="mb-4">
          <h3 className="text-sm font-semibold tracking-tight text-white uppercase font-mono text-gray-400">Weekly Complaint Trends</h3>
          <p className="text-xs text-gray-500">Daily triage count across major service sectors</p>
        </div>
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={complaintTrendData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.03)" vertical={false} />
              <XAxis dataKey="day" stroke="#4b5563" fontSize={11} fontStyle="mono" tickLine={false} />
              <YAxis stroke="#4b5563" fontSize={11} fontStyle="mono" tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend iconSize={8} iconType="circle" wrapperStyle={{ fontSize: 11, fontStyle: 'mono', color: '#9ca3af', paddingTop: 8 }} />
              <Line type="monotone" dataKey="Sanitation" stroke="#06b6d4" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
              <Line type="monotone" dataKey="Roads" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
              <Line type="monotone" dataKey="Water" stroke="#a855f7" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 2. Department-wise Issue Bar Chart */}
      <div className="glass-card p-5 rounded-2xl border border-white/5 bg-slate-900/10 flex flex-col justify-between h-[320px]">
        <div className="mb-4">
          <h3 className="text-sm font-semibold tracking-tight text-white uppercase font-mono text-gray-400">Department Backlogs vs Resolutions</h3>
          <p className="text-xs text-gray-500">Active backlog queue against resolved cases</p>
        </div>
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={departmentData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.03)" vertical={false} />
              <XAxis dataKey="name" stroke="#4b5563" fontSize={10} fontStyle="mono" tickLine={false} />
              <YAxis stroke="#4b5563" fontSize={11} fontStyle="mono" tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend iconSize={8} iconType="circle" wrapperStyle={{ fontSize: 11, fontStyle: 'mono', color: '#9ca3af', paddingTop: 8 }} />
              <Bar dataKey="active" fill="#f97316" radius={[4, 4, 0, 0]} name="Active Issues" />
              <Bar dataKey="resolved" fill="#10b981" radius={[4, 4, 0, 0]} name="Resolved Today" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 3. Complaint Category Pie Chart */}
      <div className="glass-card p-5 rounded-2xl border border-white/5 bg-slate-900/10 flex flex-col justify-between h-[320px]">
        <div className="mb-4">
          <h3 className="text-sm font-semibold tracking-tight text-white uppercase font-mono text-gray-400">Complaint Distribution</h3>
          <p className="text-xs text-gray-500">Breakdown of municipal logs by intelligence category</p>
        </div>
        <div className="flex-1 min-h-0 flex flex-col md:flex-row items-center justify-between gap-2">
          <div className="w-full md:w-1/2 h-full min-h-[180px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-col gap-2 w-full md:w-1/2 justify-center font-mono">
            {categoryData.map((cat, idx) => (
              <div key={idx} className="flex items-center text-xs justify-between py-1 border-b border-white/5">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                  <span className="text-gray-400 font-light truncate max-w-[120px]">{cat.name}</span>
                </div>
                <span className="text-white font-bold">{cat.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Monthly Resolution Graph */}
      <div className="glass-card p-5 rounded-2xl border border-white/5 bg-slate-900/10 flex flex-col justify-between h-[320px]">
        <div className="mb-4">
          <h3 className="text-sm font-semibold tracking-tight text-white uppercase font-mono text-gray-400">Monthly Processing Rate</h3>
          <p className="text-xs text-gray-500">Comparing incoming tickets vs total completions</p>
        </div>
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={monthlyResolutionData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <defs>
                <linearGradient id="glowCyan" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="glowPurple" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.03)" vertical={false} />
              <XAxis dataKey="month" stroke="#4b5563" fontSize={11} fontStyle="mono" tickLine={false} />
              <YAxis stroke="#4b5563" fontSize={11} fontStyle="mono" tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend iconSize={8} iconType="circle" wrapperStyle={{ fontSize: 11, fontStyle: 'mono', color: '#9ca3af', paddingTop: 8 }} />
              <Area type="monotone" dataKey="received" stroke="#a855f7" strokeWidth={2} fillOpacity={1} fill="url(#glowPurple)" name="Tickets Received" />
              <Area type="monotone" dataKey="resolved" stroke="#06b6d4" strokeWidth={2} fillOpacity={1} fill="url(#glowCyan)" name="Tickets Resolved" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* 5. AI Traffic/Congestion Prediction Chart */}
      <div className="glass-card p-5 rounded-2xl border border-white/5 bg-slate-900/10 flex flex-col justify-between h-[320px] xl:col-span-2">
        <div className="mb-4">
          <h3 className="text-sm font-semibold tracking-tight text-white uppercase font-mono text-gray-400">AI Traffic Load Prediction</h3>
          <p className="text-xs text-gray-500">Real-time highway congestion density index vs predictive neural pathing</p>
        </div>
        <div className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={trafficPredictionData} margin={{ top: 5, right: 10, left: -20, bottom: 5 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.03)" vertical={false} />
              <XAxis dataKey="hour" stroke="#4b5563" fontSize={11} fontStyle="mono" tickLine={false} />
              <YAxis stroke="#4b5563" fontSize={11} fontStyle="mono" tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Legend iconSize={8} iconType="circle" wrapperStyle={{ fontSize: 11, fontStyle: 'mono', color: '#9ca3af', paddingTop: 8 }} />
              {/* Actual Line */}
              <Line type="monotone" dataKey="Actual Volume" stroke="#06b6d4" strokeWidth={2.5} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              {/* Predicted Area */}
              <Area type="monotone" dataKey="AI Predicted" stroke="#a855f7" strokeDasharray="5 5" fillOpacity={0.08} fill="#a855f7" name="AI Neural Projection" />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};
