import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Bot, Sparkles, ArrowRight, Check } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const AiRecommendationsCard: React.FC = () => {
  const { sendAiMessage, logMeal, triggerConfetti } = useApp();
  const [applied, setApplied] = useState<string | null>(null);
  const navigate = useNavigate();

  const recommendations = [
    {
      id: 'rec1',
      title: 'Matcha Protein Recovery Bowl',
      desc: 'Quick 10-min recipe packed with 28g protein for post-run energy.',
      type: 'nutrition',
      tag: 'Post-Run Fuel',
      icon: '🍵'
    },
    {
      id: 'rec2',
      title: '15-Min Core & Posture Reset',
      desc: 'Relieve posture strain from long sessions at your desk.',
      type: 'workout',
      tag: 'Desk Break',
      icon: '🧘‍♀️'
    }
  ];

  const handleApply = (rec: typeof recommendations[0]) => {
    if (rec.type === 'nutrition') {
      logMeal({
        name: rec.title,
        calories: 340,
        protein: 28,
        carbs: 38,
        fat: 8,
        category: 'Snack',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        icon: '🍵'
      });
      setApplied(rec.id);
      triggerConfetti();
    } else {
      sendAiMessage('Suggest a chest workout.');
      navigate('/ai-coach');
    }
  };

  return (
    <div className="soft-card soft-card-hover card-nutrition p-6 relative overflow-hidden flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-[#FFF4D6] dark:bg-amber-950/80 flex items-center justify-center text-amber-600 dark:text-[#F9E79F] shadow-sm">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#1F2937] dark:text-[#F3F4F6]">Smart AI Recommendations</h3>
            <p className="text-xs text-gray-500 dark:text-[#A0AEC0] font-medium">Tailored for your day</p>
          </div>
        </div>
      </div>

      <div className="space-y-2.5">
        {recommendations.map((rec) => (
          <div key={rec.id} className="p-3 rounded-2xl bg-white dark:bg-[#1B1F24] border border-[#E5E7EB] dark:border-[#2D333B] flex items-center justify-between gap-3 shadow-2xs">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-2xl shrink-0">{rec.icon}</span>
              <div className="min-w-0">
                <span className="text-[10px] font-bold text-amber-700 dark:text-[#F9E79F] bg-[#FFF4D6] dark:bg-amber-950/80 px-2 py-0.5 rounded-full">
                  {rec.tag}
                </span>
                <div className="text-xs font-bold text-[#1F2937] dark:text-[#F3F4F6] truncate mt-1">{rec.title}</div>
                <div className="text-[10px] text-gray-400 dark:text-[#A0AEC0] leading-tight truncate">{rec.desc}</div>
              </div>
            </div>

            <button
              onClick={() => handleApply(rec)}
              className="shrink-0 px-3 py-1.5 rounded-xl bg-[#FFF4D6] dark:bg-amber-950/80 hover:bg-amber-200 dark:hover:bg-amber-900 text-amber-900 dark:text-[#F9E79F] text-xs font-bold flex items-center gap-1 transition-all border border-amber-200 dark:border-amber-800/40"
            >
              {applied === rec.id ? (
                <span className="text-emerald-700 dark:text-[#7DCEA0] font-bold flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" /> Added
                </span>
              ) : (
                <>
                  <span>Apply</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
