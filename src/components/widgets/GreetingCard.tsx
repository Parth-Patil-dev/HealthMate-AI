import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Sparkles, MapPin, Activity, RefreshCw, Lightbulb } from 'lucide-react';
import { getDailyTip, getRandomTip } from '../../data/quotes';
import { WellnessTip, WellnessTipCategory } from '../../types';

export const GreetingCard: React.FC = () => {
  const { user } = useApp();
  const [currentTip, setCurrentTip] = useState<WellnessTip>(getDailyTip());

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 18) return 'Good Afternoon';
    return 'Good Evening';
  };

  const categoryColors: Record<WellnessTipCategory, string> = {
    Nutrition: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-[#7DCEA0] border-emerald-200 dark:border-emerald-800/40',
    Hydration: 'bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-[#5DADE2] border-blue-200 dark:border-blue-800/40',
    Sleep: 'bg-indigo-100 dark:bg-indigo-950/80 text-indigo-800 dark:text-indigo-200 border-indigo-200 dark:border-indigo-800/40',
    Fitness: 'bg-pink-100 dark:bg-rose-950/80 text-pink-800 dark:text-[#F5B7B1] border-pink-200 dark:border-pink-800/40',
    Recovery: 'bg-purple-100 dark:bg-purple-950/80 text-purple-800 dark:text-[#C39BD3] border-purple-200 dark:border-purple-800/40',
    Lifestyle: 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-[#F9E79F] border-amber-200 dark:border-amber-800/40',
  };

  const handleNextTip = () => {
    setCurrentTip(getRandomTip());
  };

  return (
    <div className="soft-card soft-card-hover card-health p-6 relative overflow-hidden flex flex-col justify-between h-full">
      {/* Decorative Blob */}
      <div className="absolute -right-8 -top-8 w-32 h-32 bg-emerald-400/20 dark:bg-emerald-600/10 rounded-full blur-2xl pointer-events-none" />

      <div className="flex items-start justify-between z-10">
        <div className="flex items-center gap-3.5">
          <div className="relative">
            <img
              src={user.avatar}
              alt={user.name}
              className="w-14 h-14 rounded-3xl object-cover ring-4 ring-white dark:ring-[#20252B] shadow-sm"
            />
            <span className="absolute bottom-0 right-0 w-4 h-4 bg-emerald-400 border-2 border-white dark:border-[#20252B] rounded-full" />
          </div>
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold text-app-secondary">
              <span>{getGreeting()}</span>
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <h2 className="text-2xl font-extrabold text-app-primary tracking-tight">{user.name}</h2>
          </div>
        </div>

        <div className="hidden sm:flex flex-col items-end">
          <span className="text-xs font-bold text-emerald-700 dark:text-[#7DCEA0] bg-[#E8F8D8] dark:bg-emerald-950/80 px-3 py-1.5 rounded-2xl flex items-center gap-1.5 border border-emerald-100 dark:border-emerald-900/40">
            <Activity className="w-3.5 h-3.5 text-emerald-600 dark:text-[#7DCEA0]" />
            Health Score {user.healthScore}
          </span>
          <span className="text-[11px] text-app-secondary flex items-center gap-1 mt-1">
            <MapPin className="w-3 h-3 text-app-muted" />
            {user.location || 'Metro Area'}
          </span>
        </div>
      </div>

      {/* Dynamic Daily Wellness Tip Section */}
      <div className="z-10 mt-4 pt-4 border-t border-app-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2 max-w-full">
          <Lightbulb className="w-4 h-4 text-amber-500 dark:text-[#F9E79F] shrink-0" />
          <p className="text-xs text-app-primary font-semibold italic">
            "{currentTip.text}"
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full border ${categoryColors[currentTip.category]}`}>
            {currentTip.category}
          </span>
          <button
            onClick={handleNextTip}
            title="New wellness tip"
            className="p-1 rounded-full text-gray-400 dark:text-[#A0AEC0] hover:text-amber-600 dark:hover:text-[#F9E79F] hover:bg-white/80 dark:hover:bg-[#20252B] transition-all"
          >
            <RefreshCw className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};

