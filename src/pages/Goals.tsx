import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Target, Plus, Award, CheckCircle2, Circle, Sparkles, ShieldCheck } from 'lucide-react';
import { AddGoalModal } from '../components/modals/AddGoalModal';

export const Goals: React.FC = () => {
  const { goals, badges, toggleGoal } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-app-primary tracking-tight">Wellness Goals & Badges</h1>
          <p className="text-xs text-app-secondary font-medium">Duolingo-inspired daily habits, streaks & milestone achievements</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-[#CDB4FF] dark:bg-purple-950/80 hover:bg-purple-200 dark:hover:bg-purple-900 text-purple-950 dark:text-[#C39BD3] font-extrabold text-sm shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" /> Add Custom Goal
        </button>
      </div>

      {/* Active Goals Grid */}
      <div className="space-y-4">
        <h2 className="text-base font-extrabold text-app-primary flex items-center gap-2">
          <Target className="w-5 h-5 text-purple-600 dark:text-[#C39BD3]" />
          <span>Active Milestones ({goals.filter((g) => !g.completed).length} Remaining)</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {goals.map((goal) => {
            const pct = Math.min(100, Math.round((goal.current / goal.target) * 100));
            return (
              <div
                key={goal.id}
                onClick={() => toggleGoal(goal.id)}
                className={`soft-card p-5 transition-all cursor-pointer space-y-3 group ${
                  goal.completed ? 'border-emerald-300 dark:border-emerald-800 bg-[#E8F8D8]/30 dark:bg-emerald-950/30' : 'hover:border-purple-300 dark:hover:border-purple-800'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-3xl shrink-0">{goal.badgeIcon}</span>
                    <div>
                      <span className="text-[10px] font-bold text-purple-700 dark:text-[#C39BD3] bg-[#CDB4FF]/30 dark:bg-purple-950/80 px-2 py-0.5 rounded-full">
                        {goal.category}
                      </span>
                      <h3 className={`text-sm font-bold mt-1 ${goal.completed ? 'line-through text-app-muted' : 'text-app-primary'}`}>
                        {goal.title}
                      </h3>
                    </div>
                  </div>

                  {goal.completed ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 dark:text-[#7DCEA0] shrink-0" />
                  ) : (
                    <Circle className="w-6 h-6 text-app-muted group-hover:text-purple-400 shrink-0" />
                  )}
                </div>

                <div className="space-y-1 pt-1">
                  <div className="flex justify-between text-xs font-semibold text-app-secondary">
                    <span>Progress</span>
                    <span>{goal.current} / {goal.target} {goal.unit} ({pct}%)</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-app-bg overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-700 ${
                        goal.completed ? 'bg-emerald-500 dark:bg-[#7DCEA0]' : 'bg-[#CDB4FF] dark:bg-[#C39BD3]'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Milestone Badges Showcase */}
      <div className="space-y-4 pt-4">
        <h2 className="text-base font-extrabold text-app-primary flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-500 dark:text-[#F9E79F]" />
          <span>Unlocked Achievement Badges</span>
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {badges.map((badge) => (
            <div
              key={badge.id}
              className={`soft-card p-4 text-center space-y-2 border transition-all ${
                badge.unlocked
                  ? 'bg-gradient-to-b from-[#FFF4D6]/60 to-transparent dark:from-amber-950/40 dark:to-transparent border-amber-200/80 dark:border-amber-900/40 shadow-xs'
                  : 'bg-app-bg opacity-50 grayscale'
              }`}
            >
              <div className="w-14 h-14 mx-auto rounded-3xl bg-app-card flex items-center justify-center text-3xl shadow-sm border border-app-border">
                {badge.icon}
              </div>
              <div className="text-xs font-black text-app-primary">{badge.title}</div>
              <p className="text-[10px] text-app-secondary leading-tight">{badge.description}</p>
              {badge.unlocked ? (
                <span className="text-[9px] font-extrabold text-amber-800 dark:text-[#F9E79F] bg-[#FFF4D6] dark:bg-amber-950/80 px-2 py-0.5 rounded-full inline-block">
                  Unlocked {badge.unlockedDate}
                </span>
              ) : (
                <span className="text-[9px] font-bold text-app-muted bg-app-bg px-2 py-0.5 rounded-full inline-block">
                  Locked
                </span>
              )}
            </div>
          ))}
        </div>
      </div>

      {isModalOpen && <AddGoalModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};
