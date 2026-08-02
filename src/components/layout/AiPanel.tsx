import React, { useState } from 'react';
import { Bot, Sparkles, Send, Lightbulb, ChevronRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';
import { getDailyTip } from '../../data/quotes';

export const AiPanel: React.FC = () => {
  const { user, sendAiMessage, caloriesConsumed, macroTotals } = useApp();
  const [quickInput, setQuickInput] = useState('');
  const navigate = useNavigate();

  const dailyTip = getDailyTip();

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickInput.trim()) return;
    sendAiMessage(quickInput);
    setQuickInput('');
    navigate('/ai-coach');
  };

  const handleChipClick = (prompt: string) => {
    sendAiMessage(prompt);
    navigate('/ai-coach');
  };

  return (
    <aside className="hidden lg:flex flex-col w-[20%] min-w-[250px] max-w-[300px] h-screen sticky top-0 p-5 bg-white dark:bg-[#171B20] border-l border-[#E5E7EB] dark:border-[#2D333B] space-y-5 overflow-y-auto select-none transition-colors duration-300">
      {/* Header */}
      <div className="flex items-center justify-between pt-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-[#FFF4D6] dark:bg-amber-950/80 flex items-center justify-center text-amber-500">
            <Sparkles className="w-4 h-4 animate-spin text-amber-500 dark:text-[#F9E79F]" style={{ animationDuration: '8s' }} />
          </div>
          <span className="font-bold text-sm text-[#1F2937] dark:text-[#F3F4F6]">AI Companion</span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-[#7DCEA0] bg-[#E8F8D8] dark:bg-emerald-950/80 px-2 py-0.5 rounded-full">
          Live Sync
        </span>
      </div>

      {/* Mini AI Coach Prompt Card */}
      <div className="bg-white dark:bg-[#20252B] rounded-[28px] p-4 border border-[#E5E7EB] dark:border-[#2D333B] shadow-sm space-y-3 transition-colors duration-300">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-2xl bg-[#FF8F6B] text-white flex items-center justify-center shrink-0 shadow-sm">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold text-[#1F2937] dark:text-[#F3F4F6]">Wellness Coach</div>
            <p className="text-[11px] text-gray-500 dark:text-[#A0AEC0] leading-relaxed mt-0.5">
              "Great job on {macroTotals.protein.current}g protein! Need a quick meal recipe or active recovery stretch?"
            </p>
          </div>
        </div>

        {/* Quick Prompts Chips */}
        <div className="space-y-1.5 pt-1">
          <button
            onClick={() => handleChipClick('Generate a 2200-calorie vegetarian diet.')}
            className="w-full text-left px-3 py-2 rounded-2xl bg-white/80 dark:bg-[#1B1F24] hover:bg-white dark:hover:bg-[#20252B] text-xs text-gray-700 dark:text-[#F3F4F6] font-medium border border-gray-100 dark:border-[#2D333B] flex items-center justify-between transition-all hover:scale-[1.01]"
          >
            <span>🥗 2200-cal Vegetarian Diet</span>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400 dark:text-[#718096]" />
          </button>
          <button
            onClick={() => handleChipClick('Suggest a chest workout.')}
            className="w-full text-left px-3 py-2 rounded-2xl bg-white/80 dark:bg-[#1B1F24] hover:bg-white dark:hover:bg-[#20252B] text-xs text-gray-700 dark:text-[#F3F4F6] font-medium border border-gray-100 dark:border-[#2D333B] flex items-center justify-between transition-all hover:scale-[1.01]"
          >
            <span>💪 Quick Chest Workout</span>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400 dark:text-[#718096]" />
          </button>
          <button
            onClick={() => handleChipClick('How much protein did I eat?')}
            className="w-full text-left px-3 py-2 rounded-2xl bg-white/80 dark:bg-[#1B1F24] hover:bg-white dark:hover:bg-[#20252B] text-xs text-gray-700 dark:text-[#F3F4F6] font-medium border border-gray-100 dark:border-[#2D333B] flex items-center justify-between transition-all hover:scale-[1.01]"
          >
            <span>🥚 Protein Status Check</span>
            <ChevronRight className="w-3.5 h-3.5 text-gray-400 dark:text-[#718096]" />
          </button>
        </div>

        {/* Quick Chat Input */}
        <form onSubmit={handleQuickSubmit} className="relative pt-1">
          <input
            type="text"
            value={quickInput}
            onChange={(e) => setQuickInput(e.target.value)}
            placeholder="Ask AI Coach..."
            className="w-full pl-3.5 pr-9 py-2.5 rounded-2xl text-xs bg-white dark:bg-[#1B1F24] border border-gray-200 dark:border-[#2D333B] focus:outline-none focus:ring-2 focus:ring-[#CDB4FF]/50 text-gray-800 dark:text-[#F3F4F6] placeholder-gray-400 dark:placeholder-gray-500"
          />
          <button
            type="submit"
            className="absolute right-1.5 top-2.5 p-1.5 rounded-xl bg-[#CDB4FF] dark:bg-purple-900/80 text-purple-900 dark:text-purple-200 hover:opacity-90 transition-opacity"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>

      {/* Daily Wellness Tip */}
      <div className="bg-[#FFF4D6]/70 dark:bg-amber-950/40 rounded-[28px] p-4 border border-amber-100/80 dark:border-amber-900/40 shadow-sm space-y-2 transition-colors duration-300">
        <div className="flex items-center justify-between text-amber-800 dark:text-[#F9E79F] font-bold text-xs">
          <div className="flex items-center gap-1.5">
            <Lightbulb className="w-4 h-4 text-amber-600 dark:text-[#F9E79F]" />
            <span>Daily Wellness Tip</span>
          </div>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-100/80 dark:bg-amber-900/60 text-amber-900 dark:text-amber-200 font-extrabold">
            {dailyTip.category}
          </span>
        </div>
        <p className="text-xs text-amber-900/90 dark:text-amber-100/90 leading-relaxed font-semibold">
          "{dailyTip.text}"
        </p>
      </div>

      {/* Daily Snapshot Pill */}
      <div className="bg-[#D8ECFF]/50 dark:bg-blue-950/30 rounded-[28px] p-4 border border-blue-100 dark:border-blue-900/30 space-y-2 transition-colors duration-300">
        <div className="text-xs font-bold text-blue-900 dark:text-[#5DADE2] flex items-center justify-between">
          <span>Daily Calorie Target</span>
          <span>{caloriesConsumed} / {user.dailyCalorieBudget} kcal</span>
        </div>
        <div className="w-full bg-white/80 dark:bg-[#1B1F24] h-2.5 rounded-full overflow-hidden">
          <div
            className="bg-[#3B82F6] dark:bg-[#5DADE2] h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, (caloriesConsumed / user.dailyCalorieBudget) * 100)}%` }}
          />
        </div>
      </div>
    </aside>
  );
};
