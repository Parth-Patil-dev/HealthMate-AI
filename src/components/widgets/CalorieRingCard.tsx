import React from 'react';
import { useApp } from '../../context/AppContext';
import { Flame, Utensils, Zap, Activity } from 'lucide-react';

export const CalorieRingCard: React.FC = () => {
  const { user, caloriesConsumed, caloriesBurned } = useApp();
  const budget = user.dailyCalorieBudget;
  const netRemaining = budget - caloriesConsumed + caloriesBurned;
  const percentConsumed = Math.min(100, Math.round((caloriesConsumed / budget) * 100));

  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentConsumed / 100) * circumference;

  return (
    <div className="soft-card soft-card-hover card-calories p-6 relative overflow-hidden flex flex-col justify-between h-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-[#FFE0E8] dark:bg-rose-950/80 flex items-center justify-center text-pink-600 dark:text-[#FF9F7A] shadow-sm">
            <Flame className="w-6 h-6 text-pink-500 dark:text-[#FF9F7A]" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-app-primary">Energy & Calories</h3>
            <p className="text-xs text-app-secondary font-medium">Daily Budget: {budget} kcal</p>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-around my-3">
        {/* SVG Calorie Circle */}
        <div className="relative w-28 h-28 flex items-center justify-center">
          <svg className="w-full h-full transform -rotate-90">
            <circle cx="56" cy="56" r={radius} stroke="currentColor" className="text-app-muted opacity-30" strokeWidth="10" fill="transparent" />
            <circle
              cx="56"
              cy="56"
              r={radius}
              stroke="url(#calorieGradient)"
              strokeWidth="10"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              fill="transparent"
              className="transition-all duration-1000 ease-out"
            />
            <defs>
              <linearGradient id="calorieGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FF8F6B" />
                <stop offset="100%" stopColor="#EC4899" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute flex flex-col items-center justify-center text-center">
            <span className="text-xl font-black text-app-primary leading-none">{netRemaining}</span>
            <span className="text-[10px] font-bold text-app-secondary mt-1">kcal left</span>
          </div>
        </div>

        {/* Breakdown */}
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#FF8F6B]" />
            <div>
              <div className="text-[10px] text-app-secondary">Eaten</div>
              <div className="font-bold text-app-primary">{caloriesConsumed} kcal</div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-[#3B82F6] dark:bg-[#5DADE2]" />
            <div>
              <div className="text-[10px] text-app-secondary">Burned</div>
              <div className="font-bold text-app-primary">{caloriesBurned} kcal</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
