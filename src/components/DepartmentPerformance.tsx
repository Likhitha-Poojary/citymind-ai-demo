import React from 'react';
import { departmentWorkloads } from '../data/mockData';

export const DepartmentPerformance: React.FC = () => {
  const departments = departmentWorkloads;

  return (
    <div className="glass-card p-5 rounded-2xl border border-white/5 bg-slate-900/10 select-none">
      <div className="mb-5">
        <h3 className="text-sm font-semibold tracking-tight text-white uppercase font-mono text-gray-400">Department performance</h3>
        <p className="text-xs text-gray-500">Live operational dispatch completion ratings</p>
      </div>

      <div className="space-y-4">
        {departments.map((dept, idx) => (
          <div key={idx} className="space-y-1.5 font-mono text-xs">
            <div className="flex justify-between items-baseline">
              <div className="flex items-center gap-2">
                <span className="text-white font-medium">{dept.name}</span>
                <span className="text-[9px] text-gray-500 font-light">• {dept.active}</span>
              </div>
              <span className="text-white font-extrabold">{dept.score}%</span>
            </div>

            {/* Glowing progress bar */}
            <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full bg-gradient-to-r ${dept.color} shadow-lg ${dept.glow}`}
                style={{ width: `${dept.score}%`, transition: 'width 1.2s cubic-bezier(0.16, 1, 0.3, 1)' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
