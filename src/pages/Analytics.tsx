import React from 'react';
import { useApp } from '../context/AppContext';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis
} from 'recharts';
import { BarChart3, TrendingDown, Droplet, Flame, Target, Sparkles } from 'lucide-react';

export const Analytics: React.FC = () => {
  const { analytics, user } = useApp();

  // 30-day habit consistency mock grid
  const habitGrid = Array.from({ length: 28 }, (_, i) => ({
    day: i + 1,
    active: i % 7 !== 0 && i % 5 !== 0,
    caloriesHit: i % 3 !== 0,
    waterHit: i % 4 !== 0
  }));

  // Goal Radar Data
  const radarData = [
    { subject: 'Hydration', score: 85 },
    { subject: 'Sleep', score: 78 },
    { subject: 'Activity', score: 82 },
    { subject: 'Nutrition', score: 90 },
    { subject: 'Recovery', score: 88 },
    { subject: 'Goals', score: 86 },
  ];

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-app-primary tracking-tight">Health & Wellness Analytics</h1>
          <p className="text-xs text-app-secondary font-medium">Trends, weight progression, hydration & habit heatmaps</p>
        </div>
        <span className="text-xs font-bold text-purple-700 dark:text-[#C39BD3] bg-[#CDB4FF]/40 dark:bg-purple-950/80 px-3 py-1.5 rounded-full">
          7-Day Insights
        </span>
      </div>

      {/* Top 2 Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weight Trend Line Chart */}
        <div className="soft-card p-6 space-y-3">
          <div className="flex items-center justify-between border-b border-app-border pb-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-2xl bg-[#CDB4FF] dark:bg-purple-950/80 text-purple-900 dark:text-[#C39BD3] flex items-center justify-center">
                <TrendingDown className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-app-primary">Weight Progression (kg)</h3>
                <p className="text-xs text-app-secondary">Target: {user.targetWeight} kg</p>
              </div>
            </div>
            <span className="text-xs font-bold text-purple-700 dark:text-[#C39BD3] bg-[#CDB4FF]/30 dark:bg-purple-950/60 px-2.5 py-1 rounded-full">
              -0.7 kg this week
            </span>
          </div>

          <div className="w-full h-52">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={analytics} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="shortDay" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'var(--text-secondary)' }} />
                <YAxis domain={['dataMin - 0.5', 'dataMax + 0.5']} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--card)', color: 'var(--text-primary)', borderRadius: '16px', border: '1px solid var(--border)' }} />
                <Line type="monotone" dataKey="weight" stroke="#C39BD3" strokeWidth={3} dot={{ r: 4, fill: '#C39BD3' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Weekly Calorie Burn Chart */}
        <div className="soft-card p-6 space-y-3">
          <div className="flex items-center justify-between border-b border-app-border pb-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-2xl bg-[#FFE0E8] dark:bg-rose-950/80 text-pink-700 dark:text-[#F5B7B1] flex items-center justify-center">
                <Flame className="w-5 h-5 transition-transform duration-200 hover:scale-[1.03]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-app-primary">Calorie Energy Balance</h3>
                <p className="text-xs text-app-secondary">In vs Active Out</p>
              </div>
            </div>
          </div>

          <div className="w-full h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="shortDay" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'var(--text-secondary)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--card)', color: 'var(--text-primary)', borderRadius: '16px', border: '1px solid var(--border)' }} />
                <Bar dataKey="caloriesIn" fill="#FF8F6B" radius={[6, 6, 0, 0]} name="In (kcal)" />
                <Bar dataKey="caloriesOut" fill="#5DADE2" radius={[6, 6, 0, 0]} name="Out (kcal)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom 2 Cards: Water Graph & Habit Consistency Heatmap & Radar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Water Intake Graph */}
        <div className="lg:col-span-6 soft-card p-6 space-y-3">
          <div className="flex items-center justify-between border-b border-app-border pb-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-2xl bg-[#D8ECFF] dark:bg-blue-950/80 text-blue-700 dark:text-[#5DADE2] flex items-center justify-center">
                <Droplet className="w-5 h-5 fill-blue-400 dark:fill-[#5DADE2] transition-transform duration-200 hover:scale-[1.03]" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-app-primary">Daily Water Intake (ml)</h3>
                <p className="text-xs text-app-secondary">Target: 2500 ml</p>
              </div>
            </div>
          </div>

          <div className="w-full h-48">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={analytics} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--border)" />
                <XAxis dataKey="shortDay" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: 'var(--text-secondary)' }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: 'var(--text-muted)' }} />
                <Tooltip contentStyle={{ backgroundColor: 'var(--card)', color: 'var(--text-primary)', borderRadius: '16px', border: '1px solid var(--border)' }} />
                <Bar dataKey="waterIntake" fill="#5DADE2" radius={[6, 6, 0, 0]} name="Water (ml)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Goal Balance Radar Chart */}
        <div className="lg:col-span-6 soft-card p-6 space-y-3">
          <div className="flex items-center justify-between border-b border-app-border pb-3">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-2xl bg-[#E8F8D8] dark:bg-emerald-950/80 text-emerald-700 dark:text-[#7DCEA0] flex items-center justify-center">
                <Target className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-app-primary">Wellness Balance Radar</h3>
                <p className="text-xs text-app-secondary">Overall Harmony Score</p>
              </div>
            </div>
          </div>

          <div className="w-full h-48 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                <PolarGrid stroke="var(--border)" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 10, fill: 'var(--text-secondary)' }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} />
                <Radar name="Wellness" dataKey="score" stroke="#7DCEA0" fill="#7DCEA0" fillOpacity={0.5} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Habit Consistency Heatmap */}
        <div className="lg:col-span-12 soft-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🌱</span>
              <div>
                <h3 className="text-base font-bold text-app-primary">28-Day Habit Consistency Matrix</h3>
                <p className="text-xs text-app-secondary">Duolingo-inspired daily wellness completion history</p>
              </div>
            </div>
            <span className="text-xs font-bold text-emerald-800 dark:text-[#7DCEA0] bg-[#E8F8D8] dark:bg-emerald-950/80 px-3 py-1 rounded-full">
              88% Consistency Rate
            </span>
          </div>

          <div className="grid grid-cols-7 sm:grid-cols-14 gap-2.5 pt-2">
            {habitGrid.map((h) => (
              <div
                key={h.day}
                className={`p-2.5 rounded-2xl flex flex-col items-center justify-center transition-transform hover:scale-110 cursor-pointer ${
                  h.active
                    ? 'bg-gradient-to-tr from-[#E8F8D8] to-[#D8ECFF] dark:from-emerald-950/90 dark:to-blue-950/90 border border-emerald-200 dark:border-emerald-800/40 text-emerald-900 dark:text-[#7DCEA0] shadow-2xs font-bold'
                    : 'bg-app-bg text-app-muted'
                }`}
              >
                <span className="text-[10px] font-bold">Day {h.day}</span>
                <span className="text-xs mt-0.5">{h.active ? '✨' : '⚪'}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
