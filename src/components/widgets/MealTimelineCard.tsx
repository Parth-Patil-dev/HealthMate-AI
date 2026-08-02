import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Utensils, Plus, Clock, Trash2 } from 'lucide-react';
import { LogMealModal } from '../modals/LogMealModal';

export const MealTimelineCard: React.FC = () => {
  const { meals, deleteMeal } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="soft-card soft-card-hover card-nutrition p-6 relative overflow-hidden flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-[#FFF4D6] dark:bg-amber-950/80 flex items-center justify-center text-amber-700 dark:text-[#F9E79F] shadow-sm">
            <Utensils className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#1F2937] dark:text-[#F3F4F6]">Today's Meal Timeline</h3>
            <p className="text-xs text-gray-500 dark:text-[#A0AEC0] font-medium">{meals.length} meals logged</p>
          </div>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-[#E8F8D8] dark:bg-emerald-950/80 hover:bg-emerald-200 dark:hover:bg-emerald-900 text-emerald-800 dark:text-[#7DCEA0] text-xs font-bold transition-all shadow-xs border border-emerald-100 dark:border-emerald-900/40"
        >
          <Plus className="w-3.5 h-3.5" /> Log Meal
        </button>
      </div>

      {/* Horizontal / Grid Timeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {meals.slice(0, 4).map((meal) => (
          <div
            key={meal.id}
            className="flex items-center gap-3 p-2.5 rounded-2xl bg-white dark:bg-[#1B1F24] border border-[#E5E7EB] dark:border-[#2D333B] hover:border-emerald-200 dark:hover:border-emerald-800 transition-all shadow-2xs group"
          >
            {meal.image ? (
              <img src={meal.image} alt={meal.name} className="w-12 h-12 rounded-2xl object-cover shrink-0" />
            ) : (
              <div className="w-12 h-12 rounded-2xl bg-[#FFF4D6] dark:bg-amber-950/60 flex items-center justify-center text-xl shrink-0">
                {meal.icon}
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-emerald-700 dark:text-[#7DCEA0] bg-[#E8F8D8] dark:bg-emerald-950/80 px-2 py-0.5 rounded-full">
                  {meal.category}
                </span>
                <span className="text-[10px] text-gray-400 dark:text-[#A0AEC0] flex items-center gap-0.5">
                  <Clock className="w-2.5 h-2.5" /> {meal.time}
                </span>
              </div>
              <div className="text-xs font-bold text-[#1F2937] dark:text-[#F3F4F6] truncate mt-1">{meal.name}</div>
              <div className="text-[11px] text-gray-400 dark:text-[#A0AEC0] font-medium">
                {meal.calories} kcal • {meal.protein}g P
              </div>
            </div>
            <button
              onClick={() => deleteMeal(meal.id)}
              className="opacity-0 group-hover:opacity-100 p-1 text-gray-300 dark:text-[#718096] hover:text-red-500 dark:hover:text-red-400 transition-opacity"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>

      {isModalOpen && <LogMealModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};
