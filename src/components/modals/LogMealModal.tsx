import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Utensils, Sparkles } from 'lucide-react';

interface LogMealModalProps {
  onClose: () => void;
}

export const LogMealModal: React.FC<LogMealModalProps> = ({ onClose }) => {
  const { logMeal } = useApp();
  const [name, setName] = useState('');
  const [category, setCategory] = useState<'Breakfast' | 'Lunch' | 'Snack' | 'Dinner'>('Breakfast');
  const [calories, setCalories] = useState('350');
  const [protein, setProtein] = useState('20');
  const [carbs, setCarbs] = useState('40');
  const [fat, setFat] = useState('10');
  const [icon, setIcon] = useState('🥗');

  const icons = ['🥣', '🥑', '🥤', '🥗', '🍳', '🍞', '🍎', '🍣', '🍕'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    logMeal({
      name,
      category,
      calories: parseInt(calories) || 300,
      protein: parseInt(protein) || 15,
      carbs: parseInt(carbs) || 35,
      fat: parseInt(fat) || 10,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      icon
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-app-card rounded-[32px] p-6 w-full max-w-md shadow-2xl border border-app-border space-y-5 animate-in fade-in zoom-in duration-200">
        <div className="flex items-center justify-between border-b border-app-border pb-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-[#E8F8D8] dark:bg-emerald-950/80 text-emerald-700 dark:text-[#7DCEA0] flex items-center justify-center">
              <Utensils className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-app-primary">Log Meal</h3>
          </div>
          <button onClick={onClose} className="p-2 text-app-muted hover:text-app-primary rounded-full hover:bg-app-bg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-app-secondary mb-1">Meal Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Avocado Tofu Wrap"
              className="w-full px-4 py-2.5 rounded-2xl bg-app-bg border border-app-border text-sm font-semibold text-app-primary focus:outline-none focus:ring-2 focus:ring-[#E8F8D8]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-app-secondary mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3 py-2.5 rounded-2xl bg-app-bg border border-app-border text-sm font-semibold text-app-primary focus:outline-none"
              >
                <option value="Breakfast">Breakfast</option>
                <option value="Lunch">Lunch</option>
                <option value="Snack">Snack</option>
                <option value="Dinner">Dinner</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-app-secondary mb-1">Calories (kcal)</label>
              <input
                type="number"
                value={calories}
                onChange={(e) => setCalories(e.target.value)}
                className="w-full px-3 py-2.5 rounded-2xl bg-app-bg border border-app-border text-sm font-semibold text-app-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-[11px] font-bold text-app-muted mb-1">Protein (g)</label>
              <input
                type="number"
                value={protein}
                onChange={(e) => setProtein(e.target.value)}
                className="w-full px-3 py-2 rounded-2xl bg-app-bg border border-app-border text-xs font-bold text-app-primary"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-app-muted mb-1">Carbs (g)</label>
              <input
                type="number"
                value={carbs}
                onChange={(e) => setCarbs(e.target.value)}
                className="w-full px-3 py-2 rounded-2xl bg-app-bg border border-app-border text-xs font-bold text-app-primary"
              />
            </div>
            <div>
              <label className="block text-[11px] font-bold text-app-muted mb-1">Fat (g)</label>
              <input
                type="number"
                value={fat}
                onChange={(e) => setFat(e.target.value)}
                className="w-full px-3 py-2 rounded-2xl bg-app-bg border border-app-border text-xs font-bold text-app-primary"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-app-secondary mb-1">Choose Icon</label>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {icons.map((ic) => (
                <button
                  type="button"
                  key={ic}
                  onClick={() => setIcon(ic)}
                  className={`w-9 h-9 rounded-2xl text-lg flex items-center justify-center shrink-0 border transition-all ${
                    icon === ic ? 'bg-[#E8F8D8] dark:bg-emerald-950/90 border-emerald-400 scale-105' : 'bg-app-bg border-app-border'
                  }`}
                >
                  {ic}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-[#E8F8D8] dark:bg-emerald-950/90 hover:bg-emerald-200 dark:hover:bg-emerald-900 text-emerald-900 dark:text-[#7DCEA0] font-extrabold text-sm shadow-sm transition-all"
          >
            Save Meal (+25 XP)
          </button>
        </form>
      </div>
    </div>
  );
};
