import React from 'react';
import { useApp } from '../../context/AppContext';
import { Droplet, Plus, Minus, GlassWater } from 'lucide-react';

export const WaterTrackerCard: React.FC = () => {
  const { user, addWater } = useApp();
  const current = user.waterIntakeMl;
  const goal = user.waterGoalMl;
  const percentage = Math.min(100, Math.round((current / goal) * 100));

  return (
    <div className="soft-card soft-card-hover card-hydration p-6 relative overflow-hidden flex flex-col justify-between h-full">
      <div className="flex items-center justify-between z-10">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-[#D8ECFF] dark:bg-blue-950/80 flex items-center justify-center text-blue-600 dark:text-[#5DADE2] shadow-sm">
            <Droplet className="w-6 h-6 fill-blue-400 dark:fill-[#5DADE2] text-blue-600 dark:text-[#5DADE2] transition-transform duration-200 hover:scale-[1.03]" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-app-primary">Hydration Tracker</h3>
            <p className="text-xs text-app-secondary font-medium">{current} / {goal} ml</p>
          </div>
        </div>
        <span className="text-xs font-bold text-blue-700 dark:text-[#5DADE2] bg-app-card px-3 py-1 rounded-full shadow-xs border border-blue-100 dark:border-blue-900/40">
          {percentage}%
        </span>
      </div>

      {/* Water Fill Visual Container */}
      <div className="relative my-4 h-24 rounded-2xl bg-app-bg/80 overflow-hidden border border-blue-100 dark:border-blue-900/40 flex items-end justify-center shadow-inner">
        {/* Fill Wave */}
        <div
          className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-blue-500 to-sky-400 dark:from-blue-600 dark:to-sky-500 transition-all duration-700 ease-out"
          style={{ height: `${percentage}%` }}
        >
          <div className="absolute -top-3 left-0 w-[200%] h-6 bg-sky-200/50 dark:bg-sky-400/40 rounded-[40%]" />
        </div>

        {/* Floating text on top */}
        <div className="relative z-10 mb-3 flex items-center gap-2 text-xs font-extrabold text-app-primary bg-app-card backdrop-blur-sm px-3 py-1 rounded-full shadow-xs border border-blue-100 dark:border-blue-900/30">
          <GlassWater className="w-4 h-4 text-blue-600 dark:text-[#5DADE2]" />
          <span>{Math.round(current / 250)} / {Math.round(goal / 250)} Glasses</span>
        </div>
      </div>

      {/* Quick Add Water Buttons */}
      <div className="grid grid-cols-3 gap-2 z-10">
        <button
          onClick={() => addWater(250)}
          className="flex items-center justify-center gap-1 py-2 px-2 bg-app-card hover:bg-blue-50 dark:hover:bg-blue-950/50 text-blue-600 dark:text-[#5DADE2] rounded-2xl border border-blue-100 dark:border-blue-900/40 font-bold text-xs transition-transform active:scale-95 shadow-xs"
        >
          <Plus className="w-3.5 h-3.5" /> 250ml
        </button>
        <button
          onClick={() => addWater(500)}
          className="flex items-center justify-center gap-1 py-2 px-2 bg-app-card hover:bg-blue-50 dark:hover:bg-blue-950/50 text-blue-600 dark:text-[#5DADE2] rounded-2xl border border-blue-100 dark:border-blue-900/40 font-bold text-xs transition-transform active:scale-95 shadow-xs"
        >
          <Plus className="w-3.5 h-3.5" /> 500ml
        </button>
        <button
          onClick={() => addWater(-250)}
          className="flex items-center justify-center gap-1 py-2 px-2 bg-app-card hover:bg-red-50 dark:hover:bg-rose-950/50 text-app-secondary hover:text-red-500 dark:hover:text-red-400 rounded-2xl border border-app-border font-medium text-xs transition-transform active:scale-95"
        >
          <Minus className="w-3.5 h-3.5" /> Undo
        </button>
      </div>
    </div>
  );
};
