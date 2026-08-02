import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Utensils, Dumbbell, BarChart3, Bot, Target, User, Settings, Flame, Sparkles, HeartPulse, Compass } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const Sidebar: React.FC = () => {
  const { user } = useApp();

  const navItems = [
    { label: 'Dashboard', path: '/', icon: LayoutDashboard, color: 'text-blue-500 dark:text-[#5DADE2]', bg: 'bg-[#D8ECFF] dark:bg-blue-950/80' },
    { label: 'Wellness Journey', path: '/journey', icon: Compass, color: 'text-amber-600 dark:text-[#F9E79F]', bg: 'bg-[#FFF4D6] dark:bg-amber-950/80' },
    { label: 'Nutrition', path: '/nutrition', icon: Utensils, color: 'text-emerald-500 dark:text-[#7DCEA0]', bg: 'bg-[#E8F8D8] dark:bg-emerald-950/80' },
    { label: 'Workout Planner', path: '/workouts', icon: Dumbbell, color: 'text-pink-500 dark:text-[#F5B7B1]', bg: 'bg-[#FFE0E8] dark:bg-rose-950/80' },
    { label: 'Analytics', path: '/analytics', icon: BarChart3, color: 'text-purple-500 dark:text-[#C39BD3]', bg: 'bg-[#CDB4FF] dark:bg-purple-950/80' },
    { label: 'AI Coach', path: '/ai-coach', icon: Bot, color: 'text-orange-500 dark:text-[#FF9F7A]', bg: 'bg-[#FFF4D6] dark:bg-orange-950/80' },
    { label: 'Goals', path: '/goals', icon: Target, color: 'text-indigo-500 dark:text-[#5DADE2]', bg: 'bg-[#D8ECFF] dark:bg-indigo-950/80' },
    { label: 'Profile', path: '/profile', icon: User, color: 'text-teal-500 dark:text-[#7DCEA0]', bg: 'bg-[#E8F8D8] dark:bg-teal-950/80' },
    { label: 'Settings', path: '/settings', icon: Settings, color: 'text-gray-500 dark:text-[#A0AEC0]', bg: 'bg-gray-200 dark:bg-gray-800' },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-[20%] min-w-[240px] max-w-[280px] h-screen sticky top-0 p-5 bg-white dark:bg-[#171B20] justify-between border-r border-[#E5E7EB] dark:border-[#2D333B] select-none transition-colors duration-300 overflow-y-auto">
      <div className="space-y-6">
        {/* Brand Header */}
        <div className="flex items-center gap-3 px-2 pt-2">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-[#FF8F6B] via-[#FFE0E8] to-[#CDB4FF] flex items-center justify-center shadow-sm text-white">
            <HeartPulse className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight text-[#1F2937] dark:text-[#F3F4F6] font-sans flex items-center gap-1.5">
              HealthMate
            </h1>
            <p className="text-xs text-gray-400 dark:text-[#A0AEC0] font-medium">Daily Wellness Companion</p>
          </div>
        </div>

        {/* Streak & XP Widget */}
        <div className="bg-white dark:bg-[#20252B] rounded-[24px] p-3.5 shadow-sm border border-[#E5E7EB] dark:border-[#2D333B] space-y-2.5 transition-colors duration-300">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-[#FFF4D6] dark:bg-amber-950/80 flex items-center justify-center text-orange-500">
                <Flame className="w-5 h-5 fill-orange-400 text-orange-500 dark:fill-[#FF9F7A] transition-transform duration-200 hover:scale-[1.03]" />
              </div>
              <div>
                <div className="text-xs text-gray-400 dark:text-[#A0AEC0] font-medium">Streak</div>
                <div className="text-sm font-bold text-[#1F2937] dark:text-[#F3F4F6]">{user.streakDays} Days Strong!</div>
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-600 dark:text-[#7DCEA0] bg-[#E8F8D8] dark:bg-emerald-950/80 px-2 py-1 rounded-full">
              Lvl {user.level}
            </span>
          </div>

          {/* Level XP Bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-[11px] text-gray-400 dark:text-[#A0AEC0] font-medium px-0.5">
              <span>{user.xp} XP</span>
              <span>2000 XP Goal</span>
            </div>
            <div className="w-full h-2 bg-gray-100 dark:bg-[#1B1F24] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#D8ECFF] via-[#E8F8D8] to-[#CDB4FF] dark:from-[#5DADE2] dark:via-[#7DCEA0] dark:to-[#C39BD3] rounded-full transition-all duration-500"
                style={{ width: `${(user.xp / 2000) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `flex items-center gap-3.5 px-4 py-3 rounded-[20px] font-semibold text-sm transition-all duration-200 ${
                    isActive
                      ? 'bg-white dark:bg-[#20252B] text-[#1F2937] dark:text-[#F3F4F6] shadow-sm border border-[#E5E7EB] dark:border-[#2D333B] font-bold scale-[1.02]'
                      : 'text-gray-500 dark:text-[#A0AEC0] hover:text-[#1F2937] dark:hover:text-[#F3F4F6] hover:bg-white/60 dark:hover:bg-[#20252B]/60'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <div
                      className={`w-8 h-8 rounded-xl flex items-center justify-center transition-colors ${
                        isActive ? item.bg : 'bg-gray-100/80 dark:bg-[#1B1F24]'
                      }`}
                    >
                      <Icon className={`w-4 h-4 ${isActive ? item.color : 'text-gray-400 dark:text-[#718096]'}`} />
                    </div>
                    <span>{item.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Mini Profile Card */}
      <div className="bg-white dark:bg-[#20252B] rounded-[24px] p-3 border border-[#E5E7EB] dark:border-[#2D333B] flex items-center gap-3 shadow-sm transition-colors duration-300">
        <img
          src={user.avatar}
          alt={user.name}
          className="w-10 h-10 rounded-2xl object-cover ring-2 ring-[#D8ECFF] dark:ring-blue-900/50"
        />
        <div className="min-w-0 flex-1">
          <div className="text-xs font-bold text-[#1F2937] dark:text-[#F3F4F6] truncate">{user.name}</div>
          <div className="text-[11px] text-gray-400 dark:text-[#A0AEC0] truncate">{user.location || 'Wellness Enthusiast'}</div>
        </div>
      </div>
    </aside>
  );
};
