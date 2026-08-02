import React from 'react';
import { useApp } from '../../context/AppContext';
import { HeartPulse, Activity, Zap, TrendingUp } from 'lucide-react';

export const HealthScoreCard: React.FC = () => {
  const { user } = useApp();
  const score = user.healthScore; // 88

  // Calculate SVG stroke
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  return (
    <div className="soft-card soft-card-hover card-health p-6 relative overflow-hidden flex flex-col justify-between h-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-2xl bg-[#E8F8D8] dark:bg-emerald-950/80 flex items-center justify-center text-emerald-600 dark:text-[#7DCEA0] shadow-sm">
            <HeartPulse className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold text-emerald-800 dark:text-[#7DCEA0] uppercase tracking-wider">Health Score</span>
            <div className="text-xs text-app-secondary font-medium">Optimal Status</div>
          </div>
        </div>
        <span className="text-xs font-bold text-emerald-700 dark:text-[#7DCEA0] bg-[#E8F8D8] dark:bg-emerald-950/80 px-2.5 py-1 rounded-full flex items-center gap-1 border border-emerald-100 dark:border-emerald-900/40">
          <TrendingUp className="w-3 h-3" /> +4 pts
        </span>
      </div>

      <div className="flex items-center justify-between my-2">
        {/* SVG Circle Gauge */}
        <div className="relative w-24 h-24 flex items-center justify-center shrink-0">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="48"
              cy="48"
              r={radius}
              stroke="currentColor"
              className="text-app-muted opacity-30"
              strokeWidth="8"
              fill="transparent"
            />
            <circle
              cx="48"
              cy="48"
              r={radius}
              stroke="url(#healthGradient)"
              strokeWidth="8"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-1000 ease-out"
            />
            <defs>
              <linearGradient id="healthGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#34D399" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-2xl font-black text-app-primary leading-none">{score}</span>
            <span className="text-[10px] font-bold text-app-secondary">/ 100</span>
          </div>
        </div>

        {/* Sub metrics list */}
        <div className="space-y-1.5 flex-1 pl-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-app-secondary">Sleep Rest</span>
            <span className="font-bold text-app-primary">7.9 hrs (92%)</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-app-secondary">Hydration</span>
            <span className="font-bold text-app-primary">70% Goal</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-app-secondary">Recovery</span>
            <span className="font-bold text-emerald-600 dark:text-[#7DCEA0]">Excellent</span>
          </div>
        </div>
      </div>
    </div>
  );
};
