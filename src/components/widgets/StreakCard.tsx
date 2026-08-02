import React from 'react';
import { useApp } from '../../context/AppContext';
import { Flame, ShieldCheck, Zap } from 'lucide-react';

export const StreakCard: React.FC = () => {
  const { user } = useApp();
  const weekDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  // Active days mock (Mon-Sun: past 5 active, today active)
  const activeDays = [true, true, true, true, true, true, true];

  return (
    <div className="soft-card soft-card-hover card-nutrition p-6 relative overflow-hidden flex flex-col justify-between h-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-[#FFF4D6] dark:bg-amber-950/80 flex items-center justify-center text-orange-500 shadow-sm">
            <Flame className="w-6 h-6 fill-orange-400 text-orange-500 dark:fill-[#FF9F7A] dark:text-[#FF9F7A] transition-transform duration-200 hover:scale-[1.03]" />
          </div>
          <div>
            <span className="text-xs font-bold text-amber-800 dark:text-[#F9E79F] uppercase tracking-wider">Daily Streak</span>
            <div className="text-2xl font-black text-app-primary">{user.streakDays} Days</div>
          </div>
        </div>

        <div className="w-9 h-9 rounded-2xl bg-app-card flex items-center justify-center shadow-xs border border-amber-100 dark:border-amber-900/40 text-amber-500">
          <ShieldCheck className="w-5 h-5 text-emerald-500 dark:text-[#7DCEA0]" />
        </div>
      </div>

      {/* Week dots */}
      <div className="mt-4 pt-3 border-t border-amber-100/60 dark:border-amber-900/30">
        <div className="flex items-center justify-between">
          {weekDays.map((day, idx) => {
            const isActive = activeDays[idx];
            return (
              <div key={idx} className="flex flex-col items-center gap-1.5">
                <span className="text-[10px] font-bold text-app-secondary">{day}</span>
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-transform hover:scale-110 ${
                    isActive
                      ? 'bg-gradient-to-tr from-orange-400 to-amber-300 dark:from-orange-500 dark:to-amber-400 text-white shadow-sm'
                      : 'bg-gray-100 dark:bg-[#1B1F24] text-gray-300 dark:text-gray-600'
                  }`}
                >
                  {isActive ? '🔥' : ''}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
