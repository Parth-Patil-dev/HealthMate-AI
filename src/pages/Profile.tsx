import React from 'react';
import { useApp } from '../context/AppContext';
import { User, Flame, Award, HeartPulse, GraduationCap, MapPin, Scale, Ruler, Sparkles, Palette } from 'lucide-react';
import { AnalyticsExportCenter } from '../components/widgets/AnalyticsExportCenter';
import { ThemeToggle } from '../components/common/ThemeToggle';

export const Profile: React.FC = () => {
  const { user, badges } = useApp();

  return (
    <div className="space-y-6 pb-12">
      {/* Header Profile Hero Card */}
      <div className="soft-card p-8 bg-app-card border border-app-border relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-center gap-6 z-10 relative">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-24 h-24 rounded-[32px] object-cover ring-4 ring-app-card shadow-md"
          />
          <div className="text-center sm:text-left space-y-1">
            <div className="flex items-center justify-center sm:justify-start gap-2">
              <h1 className="text-2xl font-black text-app-primary tracking-tight">{user.name}</h1>
              <span className="text-xs font-bold text-purple-700 dark:text-[#C39BD3] bg-[#CDB4FF]/40 dark:bg-purple-950/60 px-2.5 py-0.5 rounded-full">
                Level {user.level}
              </span>
            </div>
            <p className="text-xs text-app-secondary font-medium flex items-center justify-center sm:justify-start gap-1">
              <Sparkles className="w-4 h-4 text-purple-400" />
              {user.occupation || 'Fitness & Wellness Enthusiast'}
            </p>
            <p className="text-xs text-app-secondary flex items-center justify-center sm:justify-start gap-1">
              <MapPin className="w-3.5 h-3.5 text-app-muted" />
              {user.location || 'Metro Area'}
            </p>
          </div>
        </div>

        {/* Stats Grid Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-6 pt-6 border-t border-app-border">
          <div className="p-3 rounded-2xl bg-app-bg text-center border border-app-border">
            <span className="text-[10px] font-bold text-app-secondary uppercase">Health Score</span>
            <div className="text-xl font-black text-emerald-600 dark:text-[#7DCEA0]">{user.healthScore} / 100</div>
          </div>
          <div className="p-3 rounded-2xl bg-app-bg text-center border border-app-border">
            <span className="text-[10px] font-bold text-app-secondary uppercase">Daily Streak</span>
            <div className="text-xl font-black text-orange-500 dark:text-[#FF9F7A] flex items-center justify-center gap-1">
              <Flame className="w-5 h-5 fill-orange-400 text-orange-500 dark:fill-[#FF9F7A] transition-transform duration-200 hover:scale-[1.03]" /> {user.streakDays} Days
            </div>
          </div>
          <div className="p-3 rounded-2xl bg-app-bg text-center border border-app-border">
            <span className="text-[10px] font-bold text-app-secondary uppercase">Current Weight</span>
            <div className="text-xl font-black text-app-primary">{user.weight} {user.unitWeight}</div>
          </div>
          <div className="p-3 rounded-2xl bg-app-bg text-center border border-app-border">
            <span className="text-[10px] font-bold text-app-secondary uppercase">Total XP</span>
            <div className="text-xl font-black text-purple-700 dark:text-[#C39BD3]">{user.xp} XP</div>
          </div>
        </div>
      </div>

      {/* Profile > Appearance Section */}
      <div className="soft-card p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-app-primary flex items-center gap-2">
            <Palette className="w-5 h-5 text-[#FF8F6B]" />
            <span>Appearance & Dark Mode</span>
          </h3>
          <span className="text-xs font-semibold text-app-secondary">
            Theme Preference
          </span>
        </div>

        <ThemeToggle variant="full" />
      </div>

      {/* Body & Fitness Parameters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="soft-card p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#D8ECFF] dark:bg-blue-950/60 text-blue-700 dark:text-[#5DADE2] flex items-center justify-center">
            <Ruler className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-app-secondary font-medium">Height</span>
            <div className="text-lg font-bold text-app-primary">{user.height} cm</div>
          </div>
        </div>

        <div className="soft-card p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#FFE0E8] dark:bg-rose-950/60 text-pink-700 dark:text-[#F5B7B1] flex items-center justify-center">
            <Scale className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-app-secondary font-medium">Target Weight</span>
            <div className="text-lg font-bold text-app-primary">{user.targetWeight} {user.unitWeight}</div>
          </div>
        </div>

        <div className="soft-card p-5 flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-[#E8F8D8] dark:bg-emerald-950/60 text-emerald-700 dark:text-[#7DCEA0] flex items-center justify-center">
            <HeartPulse className="w-6 h-6" />
          </div>
          <div>
            <span className="text-xs text-app-secondary font-medium">Food Preference</span>
            <div className="text-lg font-bold text-app-primary">{user.dietPreference}</div>
          </div>
        </div>
      </div>

      {/* Unlocked Badges */}
      <div className="soft-card p-6 space-y-4">
        <h3 className="text-base font-extrabold text-app-primary flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-500" />
          <span>Wellness Badges Showcase</span>
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {badges.filter((b) => b.unlocked).map((badge) => (
            <div key={badge.id} className="p-4 rounded-2xl bg-app-bg border border-app-border text-center space-y-1">
              <div className="text-3xl">{badge.icon}</div>
              <div className="text-xs font-bold text-app-primary">{badge.title}</div>
              <div className="text-[10px] text-app-secondary">{badge.description}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Analytics Export Center */}
      <AnalyticsExportCenter />
    </div>
  );
};

