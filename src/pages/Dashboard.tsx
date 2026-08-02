import React from 'react';
import { GreetingCard } from '../components/widgets/GreetingCard';
import { StreakCard } from '../components/widgets/StreakCard';
import { HealthScoreCard } from '../components/widgets/HealthScoreCard';
import { WaterTrackerCard } from '../components/widgets/WaterTrackerCard';
import { CalorieRingCard } from '../components/widgets/CalorieRingCard';
import { WeightGaugeCard } from '../components/widgets/WeightGaugeCard';
import { MacroBreakdownCard } from '../components/widgets/MacroBreakdownCard';
import { MealTimelineCard } from '../components/widgets/MealTimelineCard';
import { WeeklyAnalyticsCard } from '../components/widgets/WeeklyAnalyticsCard';
import { GoalProgressCard } from '../components/widgets/GoalProgressCard';
import { AiRecommendationsCard } from '../components/widgets/AiRecommendationsCard';
import { DailyQuoteCard } from '../components/widgets/DailyQuoteCard';

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 pb-12">
      {/* Page Title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-app-primary tracking-tight">Today's Wellness Hub</h1>
          <p className="text-xs text-app-secondary font-medium">HealthMate • Real-time Health Snapshot</p>
        </div>
        <span className="text-xs font-bold text-app-primary bg-app-card px-3.5 py-1.5 rounded-full border border-app-border shadow-2xs">
          📅 {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
        </span>
      </div>

      {/* Bento Grid Layout - grid-cols-12 gap-6 */}
      <div className="grid grid-cols-12 gap-6">
        {/* TOP ROW */}
        <div className="col-span-12 lg:col-span-6 min-h-[200px]">
          <GreetingCard />
        </div>
        <div className="col-span-12 sm:col-span-6 lg:col-span-3 min-h-[200px]">
          <StreakCard />
        </div>
        <div className="col-span-12 sm:col-span-6 lg:col-span-3 min-h-[200px]">
          <HealthScoreCard />
        </div>

        {/* MIDDLE ROW */}
        <div className="col-span-12 sm:col-span-6 lg:col-span-3 min-h-[230px]">
          <WaterTrackerCard />
        </div>
        <div className="col-span-12 sm:col-span-6 lg:col-span-3 min-h-[230px]">
          <CalorieRingCard />
        </div>
        <div className="col-span-12 sm:col-span-6 lg:col-span-3 min-h-[230px]">
          <WeightGaugeCard />
        </div>
        <div className="col-span-12 sm:col-span-6 lg:col-span-3 min-h-[230px]">
          <MacroBreakdownCard />
        </div>

        {/* BOTTOM ROW */}
        <div className="col-span-12 lg:col-span-6 min-h-[260px]">
          <MealTimelineCard />
        </div>
        <div className="col-span-12 lg:col-span-6 min-h-[260px]">
          <WeeklyAnalyticsCard />
        </div>
        <div className="col-span-12 lg:col-span-6 min-h-[240px]">
          <GoalProgressCard />
        </div>
        <div className="col-span-12 lg:col-span-6 min-h-[240px]">
          <DailyQuoteCard />
        </div>
        <div className="col-span-12 min-h-[240px]">
          <AiRecommendationsCard />
        </div>
      </div>
    </div>
  );
};
