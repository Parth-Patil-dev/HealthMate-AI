import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Target } from 'lucide-react';

interface AddGoalModalProps {
  onClose: () => void;
}

export const AddGoalModal: React.FC<AddGoalModalProps> = ({ onClose }) => {
  const { addGoal } = useApp();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Nutrition' | 'Fitness' | 'Hydration' | 'Mindfulness' | 'Lifestyle'>('Nutrition');
  const [target, setTarget] = useState('100');
  const [unit, setUnit] = useState('g');
  const [badgeIcon, setBadgeIcon] = useState('🎯');

  const icons = ['🎯', '💧', '👟', '🍳', '🌙', '🍵', '🧘', '🥚', '🏃‍♀️'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    addGoal({
      title,
      category,
      current: 0,
      target: parseFloat(target) || 100,
      unit,
      badgeIcon,
      color: '#CDB4FF'
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-app-card rounded-[32px] p-6 w-full max-w-md shadow-2xl border border-app-border space-y-5">
        <div className="flex items-center justify-between border-b border-app-border pb-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-[#CDB4FF] dark:bg-purple-950/80 text-purple-900 dark:text-[#C39BD3] flex items-center justify-center">
              <Target className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-app-primary">Add Wellness Goal</h3>
          </div>
          <button onClick={onClose} className="p-2 text-app-muted hover:text-app-primary rounded-full hover:bg-app-bg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-app-secondary mb-1">Goal Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. 10k Daily Steps"
              className="w-full px-4 py-2.5 rounded-2xl bg-app-bg border border-app-border text-sm font-semibold text-app-primary focus:outline-none"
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
                <option value="Nutrition">Nutrition</option>
                <option value="Fitness">Fitness</option>
                <option value="Hydration">Hydration</option>
                <option value="Mindfulness">Mindfulness</option>
                <option value="Lifestyle">Lifestyle</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-app-secondary mb-1">Target Number</label>
              <input
                type="number"
                value={target}
                onChange={(e) => setTarget(e.target.value)}
                className="w-full px-3 py-2.5 rounded-2xl bg-app-bg border border-app-border text-sm font-semibold text-app-primary focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-app-secondary mb-1">Unit (e.g. ml, steps, hrs, g)</label>
            <input
              type="text"
              value={unit}
              onChange={(e) => setUnit(e.target.value)}
              className="w-full px-4 py-2 rounded-2xl bg-app-bg border border-app-border text-sm font-semibold text-app-primary focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-app-secondary mb-1">Icon Badge</label>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {icons.map((ic) => (
                <button
                  type="button"
                  key={ic}
                  onClick={() => setBadgeIcon(ic)}
                  className={`w-9 h-9 rounded-2xl text-lg flex items-center justify-center shrink-0 border transition-all ${
                    badgeIcon === ic ? 'bg-[#CDB4FF] dark:bg-purple-950/90 border-purple-400 scale-105' : 'bg-app-bg border-app-border'
                  }`}
                >
                  {ic}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-[#CDB4FF] dark:bg-purple-950/90 hover:bg-purple-200 dark:hover:bg-purple-900 text-purple-950 dark:text-[#C39BD3] font-extrabold text-sm shadow-sm transition-all"
          >
            Create Goal
          </button>
        </form>
      </div>
    </div>
  );
};
