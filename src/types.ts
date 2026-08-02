export interface UserProfile {
  name: string;
  avatar: string;
  location?: string;
  streakDays: number;
  healthScore: number;
  weight: number; // in kg
  targetWeight: number; // in kg
  height: number; // in cm
  dailyCalorieBudget: number;
  waterGoalMl: number;
  waterIntakeMl: number;
  dietPreference: 'Vegetarian' | 'Non-Vegetarian' | 'Eggetarian' | 'Vegan' | 'Balanced';
  unitWeight: 'kg' | 'lbs';
  unitWater: 'ml' | 'oz';
  xp: number;
  level: number;
}

export interface MacroData {
  protein: { current: number; target: number };
  carbs: { current: number; target: number };
  fat: { current: number; target: number };
}

export interface MealItem {
  id: string;
  name: string;
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  category: 'Breakfast' | 'Lunch' | 'Snack' | 'Dinner';
  time: string;
  icon: string;
  image?: string;
}

export interface Exercise {
  id: string;
  name: string;
  muscleGroup: 'Chest' | 'Back' | 'Legs' | 'Core' | 'Arms' | 'Shoulders' | 'Full Body';
  sets: number;
  reps: string;
  durationMin?: number;
  completed: boolean;
  caloriesBurned: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export interface WorkoutPlan {
  id: string;
  title: string;
  day: string;
  category: string;
  durationMinutes: number;
  caloriesBurned: number;
  exercises: Exercise[];
  completed: boolean;
  color: string;
}

export interface AnalyticsDay {
  day: string;
  shortDay: string;
  caloriesIn: number;
  caloriesOut: number;
  waterIntake: number;
  weight: number;
  steps: number;
  sleepHours: number;
  activeMinutes: number;
}

export interface Goal {
  id: string;
  title: string;
  category: 'Nutrition' | 'Fitness' | 'Hydration' | 'Mindfulness' | 'Lifestyle';
  current: number;
  target: number;
  unit: string;
  badgeIcon: string;
  completed: boolean;
  color: string;
  deadline?: string;
}

export interface AiChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
  cardType?: 'diet' | 'workout' | 'insight' | 'macro' | 'general';
  cardData?: any;
}

export interface AchievementBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  unlockedDate?: string;
  category: string;
}

export type QuoteCategory = 'Nutrition' | 'Hydration' | 'Sleep' | 'Fitness' | 'Recovery' | 'Lifestyle';
export type WellnessTipCategory = QuoteCategory;

export interface WellnessTip {
  id: string;
  text: string;
  category: WellnessTipCategory;
}

export type Quote = WellnessTip;

export type JourneyFilter = 'Overall' | 'Hydration' | 'Nutrition' | 'Workout' | 'Sleep' | 'Weight';

export interface DailyWellnessLog {
  date: string;
  waterIntakeMl: number;
  waterTargetMl: number;
  caloriesIn: number;
  caloriesTarget: number;
  proteinG: number;
  proteinTargetG: number;
  workoutName: string;
  workoutDurationMin: number;
  workoutCompleted: boolean;
  sleepHours: number;
  sleepTargetHours: number;
  weightKg: number;
  weightTargetKg: number;
  streakActive: boolean;
  streakCount: number;
  hasData: boolean;
}

