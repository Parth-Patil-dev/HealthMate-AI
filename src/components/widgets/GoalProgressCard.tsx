import React from 'react';
import { useApp } from '../../context/AppContext';
import { Target, CheckCircle2, Circle } from 'lucide-react';

export const GoalProgressCard: React.FC = () => {
  const { goals, toggleGoal } = useApp();

  return (
    <div className="soft-card soft-card-hover p-6 bg-white dark:bg-[#20252B] border-[#E5E7EB] dark:border-[#2D333B] relative overflow-hidden flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-[#CDB4FF] dark:bg-purple-950/80 flex items-center justify-center text-purple-900 dark:text-[#C39BD3] shadow-sm">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-app-primary">Daily Wellness Goals</h3>
            <p className="text-xs text-app-secondary font-medium">Daily Target Milestones</p>
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        {goals.slice(0, 3).map((goal) => {
          const pct = Math.min(100, Math.round((goal.current / goal.target) * 100));
          return (
            <div
              key={goal.id}
              onClick={() => toggleGoal(goal.id)}
              className="p-3 rounded-2xl bg-[#FAFAFA] dark:bg-[#1B1F24] border border-[#E5E7EB] dark:border-[#2D333B] hover:border-purple-300 dark:hover:border-purple-800 transition-all cursor-pointer shadow-2xs flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <span className="text-xl">{goal.badgeIcon}</span>
                <div>
                  <div className={`text-xs font-bold ${goal.completed ? 'line-through text-app-muted' : 'text-app-primary'}`}>
                    {goal.title}
                  </div>
                  <div className="text-[10px] text-app-secondary font-medium">
                    {goal.current} / {goal.target} {goal.unit} ({pct}%)
                  </div>
                </div>
              </div>

              {goal.completed ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-500 dark:text-[#7DCEA0]" />
              ) : (
                <Circle className="w-5 h-5 text-gray-300 dark:text-[#718096] group-hover:text-purple-400" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
