import React from 'react';
import { useApp } from '../../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { BarChart3 } from 'lucide-react';

export const WeeklyAnalyticsCard: React.FC = () => {
  const { analytics } = useApp();

  return (
    <div className="soft-card soft-card-hover card-hydration p-6 relative overflow-hidden flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-[#D8ECFF] dark:bg-blue-950/80 flex items-center justify-center text-blue-700 dark:text-[#5DADE2] shadow-sm">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-app-primary">Weekly Energy Overview</h3>
            <p className="text-xs text-app-secondary font-medium">Calories In vs Burned</p>
          </div>
        </div>
      </div>

      <div className="w-full h-44 mt-1">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={analytics} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
            <XAxis dataKey="shortDay" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'var(--text-secondary)' }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: 'var(--card)',
                color: 'var(--text-primary)',
                borderRadius: '16px',
                border: '1px solid var(--border)',
                boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)',
                fontSize: '12px'
              }}
            />
            <Bar dataKey="caloriesIn" fill="#FF8F6B" radius={[8, 8, 0, 0]} name="In (kcal)" />
            <Bar dataKey="caloriesOut" fill="#5DADE2" radius={[8, 8, 0, 0]} name="Burned (kcal)" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
