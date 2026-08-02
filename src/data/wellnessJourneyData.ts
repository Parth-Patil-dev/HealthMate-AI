import { DailyWellnessLog, JourneyFilter } from '../types';

/**
 * Deterministically generates or calculates a DailyWellnessLog for any given date string (YYYY-MM-DD).
 */
export function getWellnessLogForDate(dateStr: string): DailyWellnessLog {
  const [year, month, day] = dateStr.split('-').map(Number);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const targetDate = new Date(year, month - 1, day);
  targetDate.setHours(0, 0, 0, 0);

  // Future dates have no logged data yet
  if (targetDate > today) {
    return {
      date: dateStr,
      waterIntakeMl: 0,
      waterTargetMl: 2500,
      caloriesIn: 0,
      caloriesTarget: 2100,
      proteinG: 0,
      proteinTargetG: 120,
      workoutName: 'Scheduled Rest',
      workoutDurationMin: 0,
      workoutCompleted: false,
      sleepHours: 0,
      sleepTargetHours: 8.0,
      weightKg: 64.5,
      weightTargetKg: 64.0,
      streakActive: false,
      streakCount: 0,
      hasData: false
    };
  }

  // Use a pseudo-random hash based on year, month, day to generate realistic daily logs
  const hash = (year * 365 + month * 31 + day * 17) % 100;
  
  // Create varied performance patterns for past days
  let completionFactor = 0.9;
  if (hash % 7 === 0) {
    completionFactor = 0.25; // Missed day / low effort
  } else if (hash % 5 === 0) {
    completionFactor = 0.55; // Below average
  } else if (hash % 3 === 0) {
    completionFactor = 0.82; // Partially completed
  } else {
    completionFactor = 1.05; // All goals completed!
  }

  const waterIntakeMl = Math.round(2500 * (0.5 + completionFactor * 0.55));
  const caloriesIn = Math.round(2100 * (0.8 + (hash % 20) * 0.015));
  const proteinG = Math.round(120 * (0.6 + completionFactor * 0.45));
  
  const workoutsList = [
    'Outdoor Morning Jog & Stretches',
    'Upper Body & Core Sculpt',
    'Track Interval Run',
    'Desk Yoga & Joint Mobility',
    'Core & Abs Circuit',
    'Evening Power Walk'
  ];
  const workoutName = completionFactor > 0.4 ? workoutsList[hash % workoutsList.length] : 'Rest Day';
  const workoutDurationMin = completionFactor > 0.4 ? Math.round(25 + (hash % 30)) : 0;
  const workoutCompleted = completionFactor > 0.6;

  const sleepHours = Number((6.0 + (hash % 30) * 0.1).toFixed(1));
  const weightKg = Number((64.2 + (hash % 10) * 0.1).toFixed(1));

  return {
    date: dateStr,
    waterIntakeMl,
    waterTargetMl: 2500,
    caloriesIn,
    caloriesTarget: 2100,
    proteinG,
    proteinTargetG: 120,
    workoutName,
    workoutDurationMin,
    workoutCompleted,
    sleepHours,
    sleepTargetHours: 8.0,
    weightKg,
    weightTargetKg: 64.0,
    streakActive: completionFactor > 0.5,
    streakCount: Math.max(1, (hash % 15) + 1),
    hasData: true
  };
}

export type StatusColor = 'green' | 'yellow' | 'orange' | 'red' | 'gray';

export interface PerformanceResult {
  status: StatusColor;
  percentage: number;
  label: string;
}

export function evaluateLogPerformance(log: DailyWellnessLog, filter: JourneyFilter): PerformanceResult {
  if (!log.hasData) {
    return { status: 'gray', percentage: 0, label: 'No Data' };
  }

  let pct = 0;

  switch (filter) {
    case 'Hydration':
      pct = Math.round((log.waterIntakeMl / log.waterTargetMl) * 100);
      break;

    case 'Nutrition':
      const calPct = log.caloriesIn <= log.caloriesTarget * 1.1 ? 100 : 70;
      const protPct = Math.min(100, (log.proteinG / log.proteinTargetG) * 100);
      pct = Math.round((calPct + protPct) / 2);
      break;

    case 'Workout':
      pct = log.workoutCompleted ? 100 : log.workoutDurationMin > 0 ? 60 : 20;
      break;

    case 'Sleep':
      pct = Math.round((log.sleepHours / log.sleepTargetHours) * 100);
      break;

    case 'Weight':
      pct = log.weightKg <= log.weightTargetKg + 0.8 ? 100 : 70;
      break;

    case 'Overall':
    default: {
      const hydr = Math.min(100, (log.waterIntakeMl / log.waterTargetMl) * 100);
      const prot = Math.min(100, (log.proteinG / log.proteinTargetG) * 100);
      const work = log.workoutCompleted ? 100 : log.workoutDurationMin > 0 ? 60 : 20;
      const sleep = Math.min(100, (log.sleepHours / log.sleepTargetHours) * 100);
      pct = Math.round((hydr + prot + work + sleep) / 4);
      break;
    }
  }

  if (pct >= 95) {
    return { status: 'green', percentage: pct, label: 'All Goals Completed' };
  } else if (pct >= 65) {
    return { status: 'yellow', percentage: pct, label: 'Partially Completed' };
  } else if (pct >= 35) {
    return { status: 'orange', percentage: pct, label: 'Below Average' };
  } else if (pct > 0) {
    return { status: 'red', percentage: pct, label: 'Missed Goals' };
  } else {
    return { status: 'gray', percentage: 0, label: 'No Data' };
  }
}
