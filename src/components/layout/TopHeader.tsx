import React from 'react';
import { Sparkles, Activity, HeartPulse } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Link } from 'react-router-dom';

export const TopHeader: React.FC = () => {
  const { user } = useApp();

  return (
    <header className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 bg-white dark:bg-[#171B20] rounded-2xl border border-[#E5E7EB] dark:border-[#2D333B] mb-4 shadow-2xs transition-colors duration-300">
      {/* Mobile/Tablet Brand Logo (lg:hidden) */}
      <div className="flex lg:hidden items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-[#FFE0E8] dark:bg-rose-950/80 text-[#FF8F6B] flex items-center justify-center font-bold">
          <HeartPulse className="w-4.5 h-4.5 text-[#FF8F6B]" />
        </div>
        <div>
          <h1 className="text-base font-black tracking-tight text-app-primary">
            HealthMate
          </h1>
        </div>
      </div>

      {/* Desktop Snapshot (hidden on mobile, visible lg:flex) */}
      <div className="hidden lg:flex items-center gap-2 text-xs font-bold text-gray-600 dark:text-[#A0AEC0]">
        <span className="p-1.5 rounded-xl bg-[#E8F8D8] dark:bg-emerald-950/80 text-emerald-700 dark:text-[#7DCEA0] flex items-center justify-center">
          <Activity className="w-3.5 h-3.5" />
        </span>
        <span className="text-[#1F2937] dark:text-[#F3F4F6]">Daily Wellness Snapshot</span>
        <span className="text-gray-300 dark:text-gray-600">•</span>
        <span className="flex items-center gap-1 text-purple-600 dark:text-[#C39BD3] font-extrabold">
          <Sparkles className="w-3.5 h-3.5" /> Health Score {user.healthScore}
        </span>
      </div>

      {/* Right Side Info & Profile Avatar on Mobile/Tablet */}
      <div className="flex items-center gap-2.5">
        <div className="flex items-center gap-1 text-xs font-extrabold text-purple-600 dark:text-[#C39BD3] bg-[#CDB4FF]/30 dark:bg-purple-950/60 px-3 py-1 rounded-full">
          <Sparkles className="w-3.5 h-3.5" />
          <span>{user.healthScore}</span>
          <span className="hidden sm:inline">/100</span>
        </div>

        {/* Profile Avatar link on mobile/tablet */}
        <Link to="/profile" className="lg:hidden flex items-center gap-2 text-xs font-medium text-app-primary hover:opacity-80 transition-opacity">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-8 h-8 rounded-full border border-app-border object-cover"
          />
        </Link>
      </div>
    </header>
  );
};
