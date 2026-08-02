import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { X, Dumbbell } from 'lucide-react';

interface LogWorkoutModalProps {
  onClose: () => void;
}

export const LogWorkoutModal: React.FC<LogWorkoutModalProps> = ({ onClose }) => {
  const { logWorkout } = useApp();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Strength');
  const [durationMinutes, setDurationMinutes] = useState('30');
  const [caloriesBurned, setCaloriesBurned] = useState('200');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    logWorkout({
      title,
      day: 'Today',
      category,
      durationMinutes: parseInt(durationMinutes) || 30,
      caloriesBurned: parseInt(caloriesBurned) || 200,
      completed: true,
      color: '#FFE0E8',
      exercises: [
        {
          id: 'e_' + Date.now(),
          name: title,
          muscleGroup: 'Full Body',
          sets: 3,
          reps: '12 reps',
          durationMin: parseInt(durationMinutes) || 30,
          completed: true,
          caloriesBurned: parseInt(caloriesBurned) || 200,
          difficulty: 'Medium'
        }
      ]
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-app-card rounded-[32px] p-6 w-full max-w-md shadow-2xl border border-app-border space-y-5">
        <div className="flex items-center justify-between border-b border-app-border pb-3">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-2xl bg-[#FFE0E8] dark:bg-rose-950/80 text-pink-700 dark:text-[#F5B7B1] flex items-center justify-center">
              <Dumbbell className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-app-primary">Log Workout Session</h3>
          </div>
          <button onClick={onClose} className="p-2 text-app-muted hover:text-app-primary rounded-full hover:bg-app-bg">
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-app-secondary mb-1">Workout Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Trail Run & Core Workout"
              className="w-full px-4 py-2.5 rounded-2xl bg-app-bg border border-app-border text-sm font-semibold text-app-primary focus:outline-none focus:ring-2 focus:ring-[#FFE0E8]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-app-secondary mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2.5 rounded-2xl bg-app-bg border border-app-border text-sm font-semibold text-app-primary focus:outline-none"
              >
                <option value="Strength">Strength</option>
                <option value="Cardio">Cardio</option>
                <option value="Recovery">Recovery & Stretch</option>
                <option value="Mindfulness">Yoga & Mind</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-app-secondary mb-1">Duration (mins)</label>
              <input
                type="number"
                value={durationMinutes}
                onChange={(e) => setDurationMinutes(e.target.value)}
                className="w-full px-3 py-2.5 rounded-2xl bg-app-bg border border-app-border text-sm font-semibold text-app-primary focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-app-secondary mb-1">Estimated Burn (kcal)</label>
            <input
              type="number"
              value={caloriesBurned}
              onChange={(e) => setCaloriesBurned(e.target.value)}
              className="w-full px-3 py-2.5 rounded-2xl bg-app-bg border border-app-border text-sm font-semibold text-app-primary focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-[#FFE0E8] dark:bg-rose-950/90 hover:bg-pink-200 dark:hover:bg-rose-900 text-pink-900 dark:text-[#F5B7B1] font-extrabold text-sm shadow-sm transition-all"
          >
            Complete Workout (+50 XP)
          </button>
        </form>
      </div>
    </div>
  );
};
