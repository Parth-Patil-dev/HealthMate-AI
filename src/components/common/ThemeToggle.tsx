import React from 'react';
import { useTheme, ThemeMode } from '../../context/ThemeContext';
import { Sun, Moon, Laptop, Check } from 'lucide-react';

interface ThemeToggleProps {
  variant?: 'compact' | 'full';
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ variant = 'compact', className = '' }) => {
  const { theme, effectiveTheme, setTheme } = useTheme();

  if (variant === 'compact') {
    return (
      <div className={`inline-flex items-center p-1 rounded-full bg-white/90 dark:bg-[#20252B]/90 border border-gray-200/80 dark:border-[#2D333B] shadow-2xs backdrop-blur-md transition-all duration-300 ${className}`}>
        <button
          type="button"
          onClick={() => setTheme('light')}
          title="Light Mode"
          className={`px-2.5 py-1 rounded-full flex items-center gap-1.5 text-xs font-bold transition-all duration-200 ${
            theme === 'light'
              ? 'bg-[#FFE0E8] text-[#FF8F6B] dark:bg-rose-950/60 dark:text-[#FF9F7A] shadow-2xs'
              : 'text-gray-500 dark:text-[#A0AEC0] hover:text-gray-800 dark:hover:text-white'
          }`}
        >
          <Sun className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Light</span>
        </button>

        <button
          type="button"
          onClick={() => setTheme('dark')}
          title="Dark Mode"
          className={`px-2.5 py-1 rounded-full flex items-center gap-1.5 text-xs font-bold transition-all duration-200 ${
            theme === 'dark'
              ? 'bg-[#1B1F24] text-[#5DADE2] border border-[#2D333B] shadow-2xs'
              : 'text-gray-500 dark:text-[#A0AEC0] hover:text-gray-800 dark:hover:text-white'
          }`}
        >
          <Moon className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">Dark</span>
        </button>

        <button
          type="button"
          onClick={() => setTheme('system')}
          title="System Default Theme"
          className={`px-2.5 py-1 rounded-full flex items-center gap-1.5 text-xs font-bold transition-all duration-200 ${
            theme === 'system'
              ? 'bg-[#E8F8D8] text-emerald-700 dark:bg-emerald-950/60 dark:text-[#7DCEA0] shadow-2xs'
              : 'text-gray-500 dark:text-[#A0AEC0] hover:text-gray-800 dark:hover:text-white'
          }`}
        >
          <Laptop className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">System</span>
        </button>
      </div>
    );
  }

  // Full appearance selector card for Profile / Settings
  const options: { mode: ThemeMode; label: string; icon: React.ReactNode; desc: string; bgClass: string; cardClass: string }[] = [
    {
      mode: 'light',
      label: 'Light Theme',
      icon: <Sun className="w-5 h-5 text-[#FF8F6B]" />,
      desc: 'Soft warm porcelain background with pastel accents',
      bgClass: 'bg-[#F2F3F7]',
      cardClass: 'bg-white border-gray-200 text-gray-800',
    },
    {
      mode: 'dark',
      label: 'Dark Theme',
      icon: <Moon className="w-5 h-5 text-[#5DADE2]" />,
      desc: 'Calming slate dark canvas with vibrant accent contrast',
      bgClass: 'bg-[#121417]',
      cardClass: 'bg-[#20252B] border-[#2D333B] text-[#F3F4F6]',
    },
    {
      mode: 'system',
      label: 'System Match',
      icon: <Laptop className="w-5 h-5 text-[#7DCEA0]" />,
      desc: 'Automatically matches your device OS light or dark mode',
      bgClass: effectiveTheme === 'dark' ? 'bg-[#121417]' : 'bg-[#F2F3F7]',
      cardClass: effectiveTheme === 'dark' ? 'bg-[#20252B] border-[#2D333B] text-[#F3F4F6]' : 'bg-white border-gray-200 text-gray-800',
    },
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {options.map((opt) => {
          const isSelected = theme === opt.mode;
          return (
            <button
              key={opt.mode}
              type="button"
              onClick={() => setTheme(opt.mode)}
              className={`p-4 rounded-2xl border text-left transition-all duration-300 relative group overflow-hidden ${
                isSelected
                  ? 'border-emerald-500 ring-2 ring-emerald-500/30 shadow-md bg-white dark:bg-[#20252B]'
                  : 'border-gray-200 dark:border-[#2D333B] bg-white dark:bg-[#20252B] hover:border-gray-300 dark:hover:border-gray-600'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="p-2 rounded-xl bg-gray-50 dark:bg-[#1B1F24] border border-gray-100 dark:border-[#2D333B]">
                  {opt.icon}
                </div>
                {isSelected && (
                  <span className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-xs">
                    <Check className="w-3.5 h-3.5" />
                  </span>
                )}
              </div>

              <div className="font-bold text-sm text-gray-800 dark:text-[#F3F4F6] mb-1 flex items-center justify-between">
                <span>{opt.label}</span>
                {opt.mode === 'system' && (
                  <span className="text-[10px] font-semibold text-emerald-600 dark:text-[#7DCEA0] bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-full">
                    Active: {effectiveTheme}
                  </span>
                )}
              </div>

              <p className="text-xs text-gray-500 dark:text-[#A0AEC0] font-medium leading-relaxed mb-3">
                {opt.desc}
              </p>

              {/* Visual Mini Preview Bar */}
              <div className={`p-2.5 rounded-xl ${opt.bgClass} border border-gray-200/60 dark:border-[#2D333B] flex items-center gap-2`}>
                <div className={`w-6 h-3 rounded-md ${opt.cardClass} shadow-2xs`} />
                <div className="h-1.5 flex-1 rounded-full bg-emerald-400/40" />
                <div className="w-2 h-2 rounded-full bg-purple-400/60" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
