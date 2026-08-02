import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Utensils,
  Dumbbell,
  Moon,
  Scale,
  Sparkles,
  Flame,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  HelpCircle,
  BarChart2,
  Trophy,
  Activity,
  X
} from 'lucide-react';
import { JourneyFilter, DailyWellnessLog } from '../types';
import {
  getWellnessLogForDate,
  evaluateLogPerformance,
  StatusColor
} from '../data/wellnessJourneyData';

export const WellnessJourney: React.FC = () => {
  // Calendar Month State (default to August 2026)
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 1)); // 0-indexed month 7 = August
  const [activeFilter, setActiveFilter] = useState<JourneyFilter>('Overall');

  // Today's Date String (YYYY-MM-DD)
  const todayStr = '2026-08-02';
  const [selectedDateStr, setSelectedDateStr] = useState<string>(todayStr);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Calendar Calculation Helpers
  const firstDayOfMonth = new Date(year, month, 1).getDay(); // 0 = Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const prevMonthDays = Array.from({ length: firstDayOfMonth }, (_, i) => {
    const d = daysInPrevMonth - firstDayOfMonth + i + 1;
    const prevMonth = month === 0 ? 11 : month - 1;
    const prevYear = month === 0 ? year - 1 : year;
    const mm = String(prevMonth + 1).padStart(2, '0');
    const dd = String(d).padStart(2, '0');
    return { dateStr: `${prevYear}-${mm}-${dd}`, dayNum: d, isCurrentMonth: false };
  });

  const currentMonthDays = Array.from({ length: daysInMonth }, (_, i) => {
    const d = i + 1;
    const mm = String(month + 1).padStart(2, '0');
    const dd = String(d).padStart(2, '0');
    return { dateStr: `${year}-${mm}-${dd}`, dayNum: d, isCurrentMonth: true };
  });

  // Calculate trailing days to make full 7-column grid rows (35 or 42 cells)
  const totalCells = Math.ceil((firstDayOfMonth + daysInMonth) / 7) * 7;
  const nextMonthDaysCount = totalCells - (prevMonthDays.length + currentMonthDays.length);
  const nextMonthDays = Array.from({ length: nextMonthDaysCount }, (_, i) => {
    const d = i + 1;
    const nextMonth = month === 11 ? 0 : month + 1;
    const nextYear = month === 11 ? year + 1 : year;
    const mm = String(nextMonth + 1).padStart(2, '0');
    const dd = String(d).padStart(2, '0');
    return { dateStr: `${nextYear}-${mm}-${dd}`, dayNum: d, isCurrentMonth: false };
  });

  const allCalendarDays = [...prevMonthDays, ...currentMonthDays, ...nextMonthDays];

  // Selected Log Details
  const selectedLog: DailyWellnessLog = getWellnessLogForDate(selectedDateStr);
  const selectedPerformance = evaluateLogPerformance(selectedLog, activeFilter);

  // Filter Buttons Configuration
  const filterTabs: { id: JourneyFilter; label: string; icon: React.ElementType; color: string; activeBg: string }[] = [
    { id: 'Overall', label: 'Overall', icon: Sparkles, color: 'text-purple-600', activeBg: 'bg-purple-600 text-white' },
    { id: 'Hydration', label: 'Hydration', icon: Droplets, color: 'text-blue-600', activeBg: 'bg-blue-600 text-white' },
    { id: 'Nutrition', label: 'Nutrition', icon: Utensils, color: 'text-emerald-600', activeBg: 'bg-emerald-600 text-white' },
    { id: 'Workout', label: 'Workout', icon: Dumbbell, color: 'text-pink-600', activeBg: 'bg-pink-600 text-white' },
    { id: 'Sleep', label: 'Sleep', icon: Moon, color: 'text-indigo-600', activeBg: 'bg-indigo-600 text-white' },
    { id: 'Weight', label: 'Weight', icon: Scale, color: 'text-amber-600', activeBg: 'bg-amber-600 text-white' },
  ];

  // Month Navigation Handlers
  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleToday = () => {
    setCurrentDate(new Date(2026, 7, 1));
    setSelectedDateStr(todayStr);
  };

  // Color Styles for Heatmap Cells
  const statusCellStyles: Record<StatusColor, { bg: string; border: string; text: string; dot: string; label: string }> = {
    green: {
      bg: 'bg-[#E8F8D8]/90 dark:bg-emerald-950/80 hover:bg-[#E8F8D8] dark:hover:bg-emerald-900/90',
      border: 'border-emerald-300/80 dark:border-emerald-800',
      text: 'text-emerald-950 dark:text-[#7DCEA0] font-black',
      dot: 'bg-emerald-500',
      label: 'All Goals Completed'
    },
    yellow: {
      bg: 'bg-[#FFF4D6]/90 dark:bg-amber-950/80 hover:bg-[#FFF4D6] dark:hover:bg-amber-900/90',
      border: 'border-amber-300/80 dark:border-amber-800',
      text: 'text-amber-950 dark:text-[#F9E79F] font-black',
      dot: 'bg-amber-500',
      label: 'Partially Completed'
    },
    orange: {
      bg: 'bg-[#FFE0E8]/90 dark:bg-rose-950/80 hover:bg-[#FFE0E8] dark:hover:bg-rose-900/90',
      border: 'border-orange-300/80 dark:border-orange-800',
      text: 'text-orange-950 dark:text-[#FF9F7A] font-black',
      dot: 'bg-orange-500',
      label: 'Below Average'
    },
    red: {
      bg: 'bg-rose-100/80 dark:bg-rose-950/60 hover:bg-rose-100 dark:hover:bg-rose-900/80',
      border: 'border-rose-300/80 dark:border-rose-800',
      text: 'text-rose-950 dark:text-[#F5B7B1] font-black',
      dot: 'bg-rose-500',
      label: 'Missed Goals'
    },
    gray: {
      bg: 'bg-gray-100/70 dark:bg-[#1B1F24] hover:bg-gray-100 dark:hover:bg-[#20252B]',
      border: 'border-gray-200/80 dark:border-[#2D333B]',
      text: 'text-gray-400 dark:text-[#A0AEC0] font-semibold',
      dot: 'bg-gray-300 dark:bg-gray-600',
      label: 'No Data'
    }
  };

  // Calculate Month Stats
  const currentMonthLogs = currentMonthDays.map(d => getWellnessLogForDate(d.dateStr));
  const completedDaysCount = currentMonthLogs.filter(l => evaluateLogPerformance(l, activeFilter).status === 'green').length;
  const partialDaysCount = currentMonthLogs.filter(l => evaluateLogPerformance(l, activeFilter).status === 'yellow').length;
  const avgCompletionPct = Math.round(
    currentMonthLogs
      .filter(l => l.hasData)
      .reduce((acc, l) => acc + evaluateLogPerformance(l, activeFilter).percentage, 0) /
      Math.max(1, currentMonthLogs.filter(l => l.hasData).length)
  );

  return (
    <div className="space-y-6 pb-16">
      {/* Page Title & Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-app-primary tracking-tight flex items-center gap-2">
            <span>Wellness Journey</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#E8F8D8] dark:bg-emerald-950/80 text-emerald-800 dark:text-[#7DCEA0] font-extrabold flex items-center gap-1">
              <CalendarIcon className="w-3.5 h-3.5 text-emerald-600 dark:text-[#7DCEA0]" /> Heatmap Calendar
            </span>
          </h1>
          <p className="text-xs text-app-secondary font-medium">
            Track monthly consistency across hydration, nutrition, workouts, sleep, and weight.
          </p>
        </div>

        <button
          onClick={handleToday}
          className="self-start sm:self-auto px-4 py-2 rounded-2xl bg-app-card hover:bg-purple-50 dark:hover:bg-purple-950/50 text-purple-700 dark:text-[#C39BD3] font-extrabold text-xs shadow-xs border border-purple-100 dark:border-purple-900/50 transition-all flex items-center gap-1.5 active:scale-95"
        >
          <Sparkles className="w-4 h-4 text-purple-600 dark:text-[#C39BD3]" />
          <span>Jump to Today</span>
        </button>
      </div>

      {/* Monthly Summary Statistics Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        <div className="soft-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#E8F8D8] dark:bg-emerald-950/80 text-emerald-700 dark:text-[#7DCEA0] flex items-center justify-center shrink-0">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-app-secondary uppercase tracking-wider">Goal Completion</span>
            <div className="text-lg font-black text-emerald-700 dark:text-[#7DCEA0]">{avgCompletionPct}%</div>
          </div>
        </div>

        <div className="soft-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#D8ECFF] dark:bg-blue-950/80 text-blue-700 dark:text-[#5DADE2] flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-app-secondary uppercase tracking-wider">100% Green Days</span>
            <div className="text-lg font-black text-blue-800 dark:text-[#5DADE2]">{completedDaysCount} Days</div>
          </div>
        </div>

        <div className="soft-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#FFF4D6] dark:bg-amber-950/80 text-amber-700 dark:text-[#F9E79F] flex items-center justify-center shrink-0">
            <Activity className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-app-secondary uppercase tracking-wider">Partial Days</span>
            <div className="text-lg font-black text-amber-800 dark:text-[#F9E79F]">{partialDaysCount} Days</div>
          </div>
        </div>

        <div className="soft-card p-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-[#FFE0E8] dark:bg-rose-950/80 text-pink-700 dark:text-[#F5B7B1] flex items-center justify-center shrink-0">
            <Flame className="w-5 h-5 fill-pink-500 text-pink-600 dark:fill-[#F5B7B1]" />
          </div>
          <div>
            <span className="text-[10px] font-bold text-app-secondary uppercase tracking-wider">Current Streak</span>
            <div className="text-lg font-black text-pink-700 dark:text-[#F5B7B1]">12 Days</div>
          </div>
        </div>
      </div>

      {/* Main Heatmap Container */}
      <div className="soft-card p-5 sm:p-7 rounded-[32px] space-y-6 shadow-sm">
        
        {/* Heatmap Controls: Month Switcher & Metric Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-app-border pb-5">
          {/* Month Switcher */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 bg-app-bg p-1 rounded-2xl border border-app-border">
              <button
                onClick={handlePrevMonth}
                title="Previous Month"
                className="p-2 rounded-xl text-app-secondary hover:text-app-primary hover:bg-app-card transition-all active:scale-95"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={handleNextMonth}
                title="Next Month"
                className="p-2 rounded-xl text-app-secondary hover:text-app-primary hover:bg-app-card transition-all active:scale-95"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <h2 className="text-xl font-black text-app-primary tracking-tight min-w-[170px]">
              {monthNames[month]} <span className="text-purple-600 dark:text-[#C39BD3]">{year}</span>
            </h2>
          </div>

          {/* Metric Filters */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {filterTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`px-3.5 py-2 rounded-2xl font-bold text-xs flex items-center gap-1.5 transition-all whitespace-nowrap shadow-xs ${
                    isActive
                      ? tab.activeBg + ' scale-[1.02] shadow-sm'
                      : 'bg-app-bg text-app-secondary hover:text-app-primary'
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : tab.color}`} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Color Coding Legend Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 p-3 rounded-2xl bg-app-bg border border-app-border text-xs">
          <span className="font-extrabold text-app-secondary uppercase text-[10px] tracking-wider flex items-center gap-1">
            <BarChart2 className="w-3.5 h-3.5 text-app-muted" /> Heatmap Color Key:
          </span>
          <div className="flex flex-wrap items-center gap-3 font-semibold text-[11px] text-app-primary">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#E8F8D8] dark:bg-emerald-950 border border-emerald-400 inline-block" />
              <span>Green = All goals completed</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#FFF4D6] dark:bg-amber-950 border border-amber-400 inline-block" />
              <span>Yellow = Partially completed</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-[#FFE0E8] dark:bg-rose-950 border border-orange-400 inline-block" />
              <span>Orange = Below average</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-rose-200 dark:bg-rose-900 border border-rose-400 inline-block" />
              <span>Red = Missed goals</span>
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-full bg-gray-200 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 inline-block" />
              <span>Gray = No data</span>
            </span>
          </div>
        </div>

        {/* Monthly Calendar Grid */}
        <div className="space-y-2">
          {/* Day of Week Headers */}
          <div className="grid grid-cols-7 text-center text-xs font-black text-app-secondary uppercase tracking-wider py-1">
            <span>Sun</span>
            <span>Mon</span>
            <span>Tue</span>
            <span>Wed</span>
            <span>Thu</span>
            <span>Fri</span>
            <span>Sat</span>
          </div>

          {/* Day Cells Grid */}
          <div className="grid grid-cols-7 gap-1.5 sm:gap-2.5">
            {allCalendarDays.map((cell) => {
              const log = getWellnessLogForDate(cell.dateStr);
              const perf = evaluateLogPerformance(log, activeFilter);
              const style = statusCellStyles[perf.status];
              const isSelected = selectedDateStr === cell.dateStr;
              const isToday = cell.dateStr === todayStr;

              return (
                <motion.button
                  key={cell.dateStr}
                  onClick={() => setSelectedDateStr(cell.dateStr)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative min-h-[60px] sm:min-h-[82px] p-1.5 sm:p-2.5 rounded-2xl sm:rounded-[24px] border transition-all flex flex-col justify-between items-start text-left cursor-pointer overflow-hidden ${
                    cell.isCurrentMonth ? style.bg : 'bg-app-bg text-app-muted border-dashed border-app-border'
                  } ${cell.isCurrentMonth ? style.border : 'border-app-border'} ${
                    isSelected ? 'ring-4 ring-purple-500/80 ring-offset-2 z-10 shadow-md' : ''
                  }`}
                >
                  {/* Day Header Row */}
                  <div className="w-full flex items-center justify-between">
                    <span
                      className={`text-xs sm:text-sm font-black ${
                        isSelected ? 'text-purple-950 font-black scale-110' : cell.isCurrentMonth ? style.text : 'text-app-muted'
                      }`}
                    >
                      {cell.dayNum}
                    </span>

                    {/* Today Marker or Status Dot */}
                    {isToday ? (
                      <span className="text-[9px] font-black px-1.5 py-0.5 rounded-full bg-purple-600 text-white shadow-xs">
                        Today
                      </span>
                    ) : (
                      cell.isCurrentMonth && (
                        <span className={`w-2 h-2 rounded-full ${style.dot}`} />
                      )
                    )}
                  </div>

                  {/* Percentage & Small Badge */}
                  {cell.isCurrentMonth && log.hasData && (
                    <div className="w-full mt-1 flex items-end justify-between">
                      <span className="text-[10px] sm:text-xs font-black">
                        {perf.percentage}%
                      </span>
                      <span className="hidden sm:inline-block text-[10px] font-semibold truncate max-w-[80%]">
                        {perf.status === 'green' ? '✓ 100%' : perf.status === 'yellow' ? '⚡ Good' : perf.status === 'orange' ? '• Mod' : '✕ Miss'}
                      </span>
                    </div>
                  )}

                  {!log.hasData && cell.isCurrentMonth && (
                    <span className="text-[9px] text-app-muted font-medium italic">
                      Pending
                    </span>
                  )}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Date Analytics Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedDateStr}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
          className="soft-card p-6 sm:p-8 rounded-[32px] shadow-lg space-y-6"
        >
          {/* Card Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-app-border pb-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-app-secondary uppercase tracking-wider">Daily Analytics Breakdown</span>
                <span className={`text-xs font-extrabold px-3 py-0.5 rounded-full border ${statusCellStyles[selectedPerformance.status].bg} ${statusCellStyles[selectedPerformance.status].border} ${statusCellStyles[selectedPerformance.status].text}`}>
                  {selectedPerformance.label} ({selectedPerformance.percentage}%)
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-app-primary">
                {new Date(selectedDateStr + 'T00:00:00').toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </h3>
            </div>

            {/* Daily Streak Status Badge */}
            <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-[#FFF4D6] dark:bg-amber-950/60 border border-amber-200 dark:border-amber-900/50 shrink-0">
              <div className="w-8 h-8 rounded-full bg-orange-500 text-white flex items-center justify-center">
                <Flame className="w-4 h-4 fill-white" />
              </div>
              <div>
                <div className="text-[10px] font-bold text-amber-800 dark:text-[#F9E79F] uppercase">Streak Status</div>
                <div className="text-xs font-black text-amber-950 dark:text-[#F3F4F6]">
                  {selectedLog.streakActive ? `🔥 Active Streak (${selectedLog.streakCount} Days)` : 'Rest / Restored'}
                </div>
              </div>
            </div>
          </div>

          {/* Detailed Metric Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Water Intake */}
            <div className="p-4 rounded-2xl bg-[#D8ECFF]/40 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/30 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-blue-900 dark:text-[#5DADE2] font-bold text-xs">
                  <Droplets className="w-4 h-4 text-blue-600 dark:text-[#5DADE2]" />
                  <span>Water Intake</span>
                </div>
                <span className="text-xs font-black text-blue-900 dark:text-[#5DADE2]">
                  {selectedLog.waterIntakeMl} / {selectedLog.waterTargetMl} ml
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-blue-100 dark:bg-[#1B1F24] overflow-hidden">
                <div
                  className="h-full bg-blue-500 dark:bg-[#5DADE2] rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, (selectedLog.waterIntakeMl / selectedLog.waterTargetMl) * 100)}%` }}
                />
              </div>
              <div className="text-[10px] font-semibold text-blue-700 dark:text-[#5DADE2] flex justify-between">
                <span>Target: 2.5 Liters</span>
                <span>{selectedLog.waterIntakeMl >= selectedLog.waterTargetMl ? 'Goal Met ✓' : 'Partial'}</span>
              </div>
            </div>

            {/* Calories Consumed */}
            <div className="p-4 rounded-2xl bg-[#E8F8D8]/40 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/30 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-emerald-900 dark:text-[#7DCEA0] font-bold text-xs">
                  <Utensils className="w-4 h-4 text-emerald-600 dark:text-[#7DCEA0]" />
                  <span>Calories Consumed</span>
                </div>
                <span className="text-xs font-black text-emerald-900 dark:text-[#7DCEA0]">
                  {selectedLog.caloriesIn} / {selectedLog.caloriesTarget} kcal
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-emerald-100 dark:bg-[#1B1F24] overflow-hidden">
                <div
                  className="h-full bg-emerald-500 dark:bg-[#7DCEA0] rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, (selectedLog.caloriesIn / selectedLog.caloriesTarget) * 100)}%` }}
                />
              </div>
              <div className="text-[10px] font-semibold text-emerald-700 dark:text-[#7DCEA0] flex justify-between">
                <span>Balanced Fuel</span>
                <span>{selectedLog.caloriesIn <= selectedLog.caloriesTarget ? 'Optimal Zone' : 'Slight Surplus'}</span>
              </div>
            </div>

            {/* Protein Intake */}
            <div className="p-4 rounded-2xl bg-[#FFE0E8]/40 dark:bg-rose-950/40 border border-pink-100 dark:border-pink-900/30 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-pink-900 dark:text-[#F5B7B1] font-bold text-xs">
                  <Sparkles className="w-4 h-4 text-pink-600 dark:text-[#F5B7B1]" />
                  <span>Protein Intake</span>
                </div>
                <span className="text-xs font-black text-pink-900 dark:text-[#F5B7B1]">
                  {selectedLog.proteinG} / {selectedLog.proteinTargetG} g
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-pink-100 dark:bg-[#1B1F24] overflow-hidden">
                <div
                  className="h-full bg-pink-500 dark:bg-[#F5B7B1] rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(100, (selectedLog.proteinG / selectedLog.proteinTargetG) * 100)}%` }}
                />
              </div>
              <div className="text-[10px] font-semibold text-pink-700 dark:text-[#F5B7B1] flex justify-between">
                <span>Muscle Recovery</span>
                <span>{selectedLog.proteinG >= selectedLog.proteinTargetG ? 'Target Reached ✓' : 'In Progress'}</span>
              </div>
            </div>

            {/* Workout Performed */}
            <div className="p-4 rounded-2xl bg-[#CDB4FF]/30 dark:bg-purple-950/40 border border-purple-100 dark:border-purple-900/30 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-purple-950 dark:text-[#C39BD3] font-bold text-xs">
                  <Dumbbell className="w-4 h-4 text-purple-700 dark:text-[#C39BD3]" />
                  <span>Workout Performed</span>
                </div>
                <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-purple-100 dark:bg-purple-900/60 text-purple-800 dark:text-purple-200">
                  {selectedLog.workoutCompleted ? 'Completed ✓' : 'Rest'}
                </span>
              </div>
              <div className="text-sm font-extrabold text-app-primary">
                {selectedLog.workoutName}
              </div>
              <div className="text-[11px] font-semibold text-purple-700 dark:text-[#C39BD3]">
                {selectedLog.workoutDurationMin > 0 ? `${selectedLog.workoutDurationMin} Minutes Active Training` : 'Recovery & Rest Day'}
              </div>
            </div>

            {/* Sleep Duration */}
            <div className="p-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/30 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-indigo-900 dark:text-[#5DADE2] font-bold text-xs">
                  <Moon className="w-4 h-4 text-indigo-600 dark:text-[#5DADE2]" />
                  <span>Sleep Duration</span>
                </div>
                <span className="text-xs font-black text-indigo-900 dark:text-[#5DADE2]">
                  {selectedLog.sleepHours} hrs
                </span>
              </div>
              <div className="text-sm font-extrabold text-app-primary">
                {selectedLog.sleepHours >= 7.5 ? 'Restful Deep Sleep' : 'Light Sleep'}
              </div>
              <div className="text-[11px] font-semibold text-indigo-700 dark:text-[#5DADE2]">
                Target: {selectedLog.sleepTargetHours} hrs • Restorative Focus
              </div>
            </div>

            {/* Weight */}
            <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/30 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-amber-900 dark:text-[#F9E79F] font-bold text-xs">
                  <Scale className="w-4 h-4 text-amber-600 dark:text-[#F9E79F]" />
                  <span>Body Weight</span>
                </div>
                <span className="text-xs font-black text-amber-900 dark:text-[#F9E79F]">
                  {selectedLog.weightKg} kg
                </span>
              </div>
              <div className="text-sm font-extrabold text-app-primary">
                Target: {selectedLog.weightTargetKg} kg
              </div>
              <div className="text-[11px] font-semibold text-amber-700 dark:text-[#F9E79F]">
                {selectedLog.weightKg <= selectedLog.weightTargetKg + 0.5 ? 'On Track for Goal' : 'Steady Maintenance'}
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
