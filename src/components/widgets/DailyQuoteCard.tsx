import React, { useState } from 'react';
import { WellnessTip, WellnessTipCategory } from '../../types';
import { WELLNESS_TIPS, getDailyTip, getRandomTip } from '../../data/quotes';
import { Lightbulb, RefreshCw, Sparkles, Filter, Check } from 'lucide-react';

export const DailyQuoteCard: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<WellnessTipCategory | 'All'>('All');
  const [activeTip, setActiveTip] = useState<WellnessTip>(getDailyTip());
  const [copied, setCopied] = useState(false);

  const filteredTips = selectedCategory === 'All'
    ? WELLNESS_TIPS
    : WELLNESS_TIPS.filter((t) => t.category === selectedCategory);

  const handleShuffle = () => {
    setActiveTip(getRandomTip(selectedCategory === 'All' ? undefined : selectedCategory));
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(`"${activeTip.text}" - Daily Wellness Tip`);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const categoryBadgeColors: Record<WellnessTipCategory, string> = {
    Nutrition: 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-[#7DCEA0] border-emerald-200 dark:border-emerald-800/40',
    Hydration: 'bg-blue-100 dark:bg-blue-950/80 text-blue-800 dark:text-[#5DADE2] border-blue-200 dark:border-blue-800/40',
    Sleep: 'bg-indigo-100 dark:bg-indigo-950/80 text-indigo-800 dark:text-indigo-200 border-indigo-200 dark:border-indigo-800/40',
    Fitness: 'bg-pink-100 dark:bg-rose-950/80 text-pink-800 dark:text-[#F5B7B1] border-pink-200 dark:border-pink-800/40',
    Recovery: 'bg-purple-100 dark:bg-purple-950/80 text-purple-800 dark:text-[#C39BD3] border-purple-200 dark:border-purple-800/40',
    Lifestyle: 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-[#F9E79F] border-amber-200 dark:border-amber-800/40',
  };

  return (
    <div className="soft-card soft-card-hover p-6 flex flex-col justify-between h-full space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-app-border pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-[#FFF4D6] dark:bg-amber-950/80 text-amber-800 dark:text-[#F9E79F] flex items-center justify-center shadow-xs">
            <Lightbulb className="w-5 h-5 text-amber-600 dark:text-[#F9E79F]" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-app-primary flex items-center gap-1.5">
              <span>Daily Wellness Tip</span>
              <span className="text-[10px] font-extrabold text-amber-800 dark:text-[#F9E79F] bg-[#FFF4D6] dark:bg-amber-950/80 px-2 py-0.5 rounded-full flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-600 dark:text-[#F9E79F]" /> 50 Tips
              </span>
            </h3>
            <p className="text-[11px] text-app-secondary font-medium">Practical wellness guidance for daily living</p>
          </div>
        </div>

        <button
          onClick={handleShuffle}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-app-bg text-app-primary font-bold text-xs border border-app-border hover:border-amber-400 transition-all active:scale-95"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Shuffle</span>
        </button>
      </div>

      {/* Active Tip Highlight Box */}
      <div className="p-5 rounded-2xl bg-app-bg border border-app-border relative space-y-3">
        <div className="flex items-center justify-between">
          <span className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full border ${categoryBadgeColors[activeTip.category]}`}>
            {activeTip.category}
          </span>
          <button
            onClick={handleCopy}
            className="text-[11px] font-bold text-app-secondary hover:text-app-primary flex items-center gap-1 transition-colors"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : null}
            <span>{copied ? 'Copied!' : 'Copy Tip'}</span>
          </button>
        </div>

        <p className="text-base font-bold text-app-primary leading-snug">
          "{activeTip.text}"
        </p>
      </div>

      {/* Category Tabs */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-xs text-app-secondary font-bold">
          <span className="flex items-center gap-1">
            <Filter className="w-3.5 h-3.5 text-app-muted" /> Filter Category ({filteredTips.length})
          </span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(['All', 'Nutrition', 'Hydration', 'Sleep', 'Fitness', 'Recovery', 'Lifestyle'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                const available = cat === 'All' ? WELLNESS_TIPS : WELLNESS_TIPS.filter((t) => t.category === cat);
                setActiveTip(available[0] || getDailyTip());
              }}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all border ${
                selectedCategory === cat
                  ? 'bg-amber-500 text-white border-amber-500 shadow-xs'
                  : 'bg-app-bg text-app-secondary border-app-border hover:text-app-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
