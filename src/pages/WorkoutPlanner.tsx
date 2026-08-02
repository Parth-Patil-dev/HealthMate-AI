import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Dumbbell, Calendar, CheckCircle2, Circle, Flame, Play, Plus, Activity, HeartPulse } from 'lucide-react';
import { MUSCLE_HEATMAP_DATA } from '../data/mockData';
import { LogWorkoutModal } from '../components/modals/LogWorkoutModal';

export const WorkoutPlanner: React.FC = () => {
  const { workouts, toggleExercise, caloriesBurned } = useApp();
  const [selectedDay, setSelectedDay] = useState('Today');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-app-primary tracking-tight">Workout & Muscle Progress</h1>
          <p className="text-xs text-app-secondary font-medium">Cardio, strength sculpting & mobility stretches</p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-[#FFE0E8] dark:bg-rose-950/80 hover:bg-pink-200 dark:hover:bg-rose-900 text-pink-900 dark:text-[#F5B7B1] font-extrabold text-sm shadow-sm transition-all"
        >
          <Plus className="w-4 h-4" /> Log Workout (+50 XP)
        </button>
      </div>

      {/* Calendar Week Selector */}
      <div className="soft-card p-4 flex items-center justify-around overflow-x-auto">
        {days.map((day, idx) => {
          const isToday = day === 'Sun'; // Today
          return (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`flex flex-col items-center py-2 px-4 rounded-2xl transition-all ${
                isToday
                  ? 'bg-gradient-to-tr from-[#FF8F6B] to-[#FFE0E8] text-white font-bold shadow-md scale-105'
                  : 'text-app-secondary hover:bg-app-bg font-semibold'
              }`}
            >
              <span className="text-[10px] uppercase font-bold tracking-wider">{day}</span>
              <span className="text-base font-black mt-0.5">{27 + idx}</span>
              <span className={`w-1.5 h-1.5 rounded-full mt-1 ${isToday ? 'bg-white' : 'bg-transparent'}`} />
            </button>
          );
        })}
      </div>

      {/* Main Grid: Workouts (Left) + Muscle Group Heatmap (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Workout Plans List */}
        <div className="lg:col-span-7 space-y-5">
          {workouts.map((plan) => (
            <div key={plan.id} className="soft-card p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-app-border pb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-2xl flex items-center justify-center text-pink-700 dark:text-[#F5B7B1] font-bold shadow-xs"
                    style={{ backgroundColor: plan.color }}
                  >
                    <Dumbbell className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-extrabold text-app-primary">{plan.title}</h3>
                    <p className="text-xs text-app-secondary font-medium">
                      {plan.category} • {plan.durationMinutes} mins • {plan.caloriesBurned} kcal
                    </p>
                  </div>
                </div>

                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full ${
                    plan.completed ? 'bg-[#E8F8D8] dark:bg-emerald-950/80 text-emerald-800 dark:text-[#7DCEA0]' : 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-[#F9E79F]'
                  }`}
                >
                  {plan.completed ? 'Completed 🎉' : 'In Progress'}
                </span>
              </div>

              {/* Exercise Cards */}
              <div className="space-y-2.5">
                {plan.exercises.map((ex) => (
                  <div
                    key={ex.id}
                    onClick={() => toggleExercise(plan.id, ex.id)}
                    className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between gap-3 ${
                      ex.completed
                        ? 'bg-app-bg border-emerald-300 dark:border-emerald-800/40 opacity-80'
                        : 'bg-app-card border-app-border hover:border-pink-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      {ex.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-500 dark:text-[#7DCEA0] shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-app-muted shrink-0" />
                      )}
                      <div>
                        <div className={`text-xs font-bold ${ex.completed ? 'line-through text-app-muted' : 'text-app-primary'}`}>
                          {ex.name}
                        </div>
                        <div className="text-[11px] text-app-secondary font-medium">
                          {ex.sets} sets x {ex.reps} • {ex.caloriesBurned} kcal
                        </div>
                      </div>
                    </div>

                    <span className="text-[10px] font-bold text-app-secondary bg-app-bg px-2 py-0.5 rounded-full">
                      {ex.muscleGroup}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Muscle Group Weekly Progress */}
        <div className="lg:col-span-5 space-y-6">
          <div className="soft-card p-6 space-y-4">
            <div className="flex items-center justify-between border-b border-app-border pb-3">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-2xl bg-[#FFE0E8] dark:bg-rose-950/80 text-pink-700 dark:text-[#F5B7B1] flex items-center justify-center">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-app-primary">Muscle Group Activity</h3>
                  <p className="text-xs text-app-secondary font-medium">Weekly workout set progress & status</p>
                </div>
              </div>
            </div>

            {/* Muscle Group Weekly Workout Progress Bars */}
            <div className="space-y-3.5">
              {MUSCLE_HEATMAP_DATA.map((item) => (
                <div key={item.muscle} className="space-y-1">
                  <div className="flex justify-between items-center text-xs font-bold">
                    <span className="text-app-primary">
                      {item.muscle} <span className="text-app-secondary font-normal">• {item.status}</span>
                    </span>
                    <span className="text-app-primary font-bold">({item.intensity}%)</span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-app-bg overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${item.intensity}%`, backgroundColor: item.color }}
                    />
                  </div>
                  <div className="flex justify-between text-[10px] text-app-secondary font-medium pt-0.5">
                    <span>Target: {item.targetSets} sets/wk</span>
                    <span>{item.completedSets} / {item.targetSets} sets completed</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Fitness Stats Pill */}
          <div className="soft-card p-5 bg-gradient-to-br from-[#FFE0E8]/80 to-[#FFF4D6]/80 dark:from-rose-950/40 dark:to-amber-950/40 border border-pink-100 dark:border-pink-900/40 space-y-2">
            <div className="flex items-center gap-2 text-pink-900 dark:text-[#F5B7B1] font-bold text-xs">
              <HeartPulse className="w-4 h-4 text-pink-600 dark:text-[#F5B7B1]" />
              <span>Cardio & Energy Burn</span>
            </div>
            <div className="text-2xl font-black text-app-primary">{caloriesBurned} kcal</div>
            <p className="text-xs text-app-secondary">Total active calories burned from today's completed exercises.</p>
          </div>
        </div>
      </div>

      {isModalOpen && <LogWorkoutModal onClose={() => setIsModalOpen(false)} />}
    </div>
  );
};
