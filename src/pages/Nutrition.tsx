import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Utensils, Plus, Droplet, Clock, Flame, PieChart, Sparkles, Trash2 } from 'lucide-react';
import { LogMealModal } from '../components/modals/LogMealModal';

export const Nutrition: React.FC = () => {
  const { meals, macroTotals, caloriesConsumed, user, addWater, deleteMeal } = useApp();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const categories = ['Breakfast', 'Lunch', 'Snack', 'Dinner'] as const;

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-app-primary tracking-tight">Nutrition & Meals</h1>
          <p className="text-xs text-app-secondary font-medium">Balanced fueling for active days, workouts, and daily wellness</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-[#E8F8D8] dark:bg-emerald-950/90 hover:bg-emerald-200 dark:hover:bg-emerald-900 text-emerald-900 dark:text-[#7DCEA0] font-extrabold text-sm shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" /> Log Meal (+25 XP)
        </button>
      </div>

      {/* Top Summary Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Calorie Progress */}
        <div className="soft-card p-5 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-bold text-app-secondary uppercase tracking-wider">Calories</span>
            <div className="text-xl font-black text-app-primary">{caloriesConsumed} / {user.dailyCalorieBudget}</div>
            <span className="text-[10px] text-emerald-600 dark:text-[#7DCEA0] font-bold">
              {user.dailyCalorieBudget - caloriesConsumed > 0 ? `${user.dailyCalorieBudget - caloriesConsumed} kcal left` : 'Budget Reached'}
            </span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-[#FFE0E8] dark:bg-rose-950/80 flex items-center justify-center text-pink-600 font-bold text-lg">
            🔥
          </div>
        </div>

        {/* Protein Bar */}
        <div className="soft-card p-5 space-y-2">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-rose-700 dark:text-[#F5B7B1]">Protein</span>
            <span className="text-app-primary">{macroTotals.protein.current} / {macroTotals.protein.target}g</span>
          </div>
          <div className="w-full bg-app-bg h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-[#FF8F6B] h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (macroTotals.protein.current / macroTotals.protein.target) * 100)}%` }}
            />
          </div>
          <p className="text-[10px] text-app-secondary">Essential for muscle repair & endurance</p>
        </div>

        {/* Carbs Bar */}
        <div className="soft-card p-5 space-y-2">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-blue-700 dark:text-[#5DADE2]">Carbs</span>
            <span className="text-app-primary">{macroTotals.carbs.current} / {macroTotals.carbs.target}g</span>
          </div>
          <div className="w-full bg-app-bg h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-[#3B82F6] h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (macroTotals.carbs.current / macroTotals.carbs.target) * 100)}%` }}
            />
          </div>
          <p className="text-[10px] text-app-secondary">Brain power & steady daily focus</p>
        </div>

        {/* Fat Bar */}
        <div className="soft-card p-5 space-y-2">
          <div className="flex justify-between text-xs font-bold">
            <span className="text-amber-700 dark:text-[#F9E79F]">Healthy Fats</span>
            <span className="text-app-primary">{macroTotals.fat.current} / {macroTotals.fat.target}g</span>
          </div>
          <div className="w-full bg-app-bg h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-[#F59E0B] h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (macroTotals.fat.current / macroTotals.fat.target) * 100)}%` }}
            />
          </div>
          <p className="text-[10px] text-app-secondary">Hormone balance & sustained focus</p>
        </div>
      </div>

      {/* Category Meal Cards (Breakfast, Lunch, Snack, Dinner) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {categories.map((cat) => {
          const categoryMeals = meals.filter((m) => m.category === cat);
          const categoryCalories = categoryMeals.reduce((acc, m) => acc + m.calories, 0);

          return (
            <div key={cat} className="soft-card p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-app-border pb-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">
                    {cat === 'Breakfast' ? '🥣' : cat === 'Lunch' ? '🥑' : cat === 'Snack' ? '🥤' : '🥗'}
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-app-primary">{cat}</h3>
                    <p className="text-xs text-app-secondary">{categoryMeals.length} item(s) logged</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-800 dark:text-[#7DCEA0] bg-[#E8F8D8] dark:bg-emerald-950/80 px-3 py-1 rounded-full">
                  {categoryCalories} kcal
                </span>
              </div>

              {categoryMeals.length === 0 ? (
                <div className="py-6 text-center text-xs text-app-secondary font-medium italic border-2 border-dashed border-app-border rounded-2xl">
                  No {cat.toLowerCase()} logged yet. Tap "+ Log Meal" above!
                </div>
              ) : (
                <div className="space-y-3">
                  {categoryMeals.map((meal) => (
                    <div
                      key={meal.id}
                      className="p-3 rounded-2xl bg-app-bg border border-app-border flex items-center justify-between gap-3 group hover:border-emerald-400 transition-all"
                    >
                      <div className="flex items-center gap-3">
                        {meal.image ? (
                          <img src={meal.image} alt={meal.name} className="w-12 h-12 rounded-2xl object-cover shrink-0" />
                        ) : (
                          <div className="w-12 h-12 rounded-2xl bg-[#FFF4D6] dark:bg-amber-950/80 flex items-center justify-center text-xl shrink-0">
                            {meal.icon}
                          </div>
                        )}
                        <div>
                          <div className="text-xs font-bold text-app-primary">{meal.name}</div>
                          <div className="text-[11px] text-app-secondary mt-0.5">
                            {meal.protein}g Protein • {meal.carbs}g Carbs • {meal.fat}g Fat
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold text-app-primary">{meal.calories} kcal</span>
                        <button
                          onClick={() => deleteMeal(meal.id)}
                          className="p-1.5 text-app-muted hover:text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Water Tracker Integration Section */}
      <div className="soft-card p-6 bg-app-card border border-blue-100 dark:border-blue-900/40 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-3xl bg-[#D8ECFF] dark:bg-blue-950/80 text-blue-600 dark:text-[#5DADE2] flex items-center justify-center shrink-0">
            <Droplet className="w-7 h-7 fill-blue-400 dark:fill-[#5DADE2] text-blue-600 dark:text-[#5DADE2] transition-transform duration-200 hover:scale-[1.03]" />
          </div>
          <div>
            <h3 className="text-base font-bold text-app-primary">Hydration Progress</h3>
            <p className="text-xs text-app-secondary">
              Logged {user.waterIntakeMl} ml of your {user.waterGoalMl} ml daily goal ({Math.round((user.waterIntakeMl / user.waterGoalMl) * 100)}%)
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => addWater(250)}
            className="px-4 py-2.5 rounded-2xl bg-app-bg hover:bg-blue-50 dark:hover:bg-blue-950/50 text-blue-700 dark:text-[#5DADE2] font-bold text-xs border border-blue-200 dark:border-blue-800 shadow-xs transition-all"
          >
            + 250ml Glass
          </button>
          <button
            onClick={() => addWater(500)}
            className="px-4 py-2.5 rounded-2xl bg-[#D8ECFF] dark:bg-blue-950/80 hover:bg-blue-200 dark:hover:bg-blue-900 text-blue-900 dark:text-[#5DADE2] font-extrabold text-xs shadow-xs transition-all"
          >
            + 500ml Bottle
          </button>
        </div>
      </div>

      {isModalOpen && <LogMealModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};
