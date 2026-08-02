import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Compass, Utensils, Dumbbell, BarChart3, Bot, Target, Settings } from 'lucide-react';

export const MobileNav: React.FC = () => {
  const items = [
    { label: 'Home', path: '/', icon: LayoutDashboard },
    { label: 'Journey', path: '/journey', icon: Compass },
    { label: 'Food', path: '/nutrition', icon: Utensils },
    { label: 'Workouts', path: '/workouts', icon: Dumbbell },
    { label: 'Stats', path: '/analytics', icon: BarChart3 },
    { label: 'AI Coach', path: '/ai-coach', icon: Bot },
    { label: 'Goals', path: '/goals', icon: Target },
    { label: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-[#171B20]/95 backdrop-blur-lg border-t border-[#E5E7EB] dark:border-[#2D333B] px-2 py-1.5 flex items-center overflow-x-auto no-scrollbar sm:justify-around shadow-lg transition-colors duration-300">
      <div className="flex items-center justify-around w-full min-w-max sm:min-w-0 px-1 gap-1">
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 px-2 py-1 rounded-2xl transition-all ${
                  isActive ? 'text-blue-600 dark:text-[#5DADE2] font-bold scale-105' : 'text-gray-400 dark:text-[#A0AEC0] font-medium'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <div className={`p-1.5 rounded-xl ${isActive ? 'bg-[#D8ECFF] dark:bg-blue-950/60' : 'bg-transparent'}`}>
                    <Icon className="w-4.5 h-4.5" />
                  </div>
                  <span className="text-[10px] whitespace-nowrap">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
