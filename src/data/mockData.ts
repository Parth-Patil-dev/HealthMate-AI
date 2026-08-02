import { UserProfile, MealItem, WorkoutPlan, AnalyticsDay, Goal, AiChatMessage, AchievementBadge } from '../types';

export const INITIAL_USER: UserProfile = {
  name: 'Max Muller',
  avatar: "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 128 128'%3E%3Crect width='128' height='128' fill='%23E2E8F0'/%3E%3Cpath d='M64 32a20 20 0 1 0 0 40 20 20 0 0 0 0-40zM32 104a32 32 0 0 1 64 0H32z' fill='%2394A3B8'/%3E%3C/svg%3E",
  location: 'Metro Area',
  streakDays: 12,
  healthScore: 88,
  weight: 64.5,
  targetWeight: 62.0,
  height: 172,
  dailyCalorieBudget: 2100,
  waterGoalMl: 2500,
  waterIntakeMl: 1750,
  dietPreference: 'Balanced',
  unitWeight: 'kg',
  unitWater: 'ml',
  xp: 1420,
  level: 5,
};

export const INITIAL_MEALS: MealItem[] = [
  {
    id: 'm1',
    name: 'Matcha Protein Oats & Berries',
    calories: 420,
    protein: 28,
    carbs: 54,
    fat: 9,
    category: 'Breakfast',
    time: '08:30 AM',
    icon: '🥣',
    image: 'https://images.unsplash.com/photo-1517673400267-0251440c45dc?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'm2',
    name: 'Avocado Tofu Crunch Toast',
    calories: 510,
    protein: 24,
    carbs: 48,
    fat: 22,
    category: 'Lunch',
    time: '12:45 PM',
    icon: '🥑',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'm3',
    name: 'Blueberry Almond Protein Shake',
    calories: 280,
    protein: 26,
    carbs: 22,
    fat: 8,
    category: 'Snack',
    time: '04:15 PM',
    icon: '🥤',
    image: 'https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'm4',
    name: 'Herb Grilled Chicken & Quinoa',
    calories: 580,
    protein: 46,
    carbs: 52,
    fat: 14,
    category: 'Dinner',
    time: '07:30 PM',
    icon: '🥗',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=300'
  }
];

export const INITIAL_WORKOUTS: WorkoutPlan[] = [
  {
    id: 'w1',
    title: 'Morning Outdoor Run & Stretches',
    day: 'Today',
    category: 'Cardio & Mind',
    durationMinutes: 25,
    caloriesBurned: 240,
    completed: true,
    color: '#D8ECFF',
    exercises: [
      { id: 'e1', name: 'Outdoor Trail Jog', muscleGroup: 'Legs', sets: 1, reps: '2.5 km', durationMin: 15, completed: true, caloriesBurned: 150, difficulty: 'Easy' },
      { id: 'e2', name: 'Hamstring & Calf Stretch', muscleGroup: 'Legs', sets: 3, reps: '45 sec hold', durationMin: 5, completed: true, caloriesBurned: 30, difficulty: 'Easy' },
      { id: 'e3', name: 'Standing Quad Stretch', muscleGroup: 'Legs', sets: 3, reps: '45 sec hold', durationMin: 5, completed: true, caloriesBurned: 30, difficulty: 'Easy' }
    ]
  },
  {
    id: 'w2',
    title: 'Upper Body & Core Sculpt',
    day: 'Today',
    category: 'Strength',
    durationMinutes: 40,
    caloriesBurned: 310,
    completed: false,
    color: '#FFE0E8',
    exercises: [
      { id: 'e4', name: 'Bench & Chair Dips', muscleGroup: 'Arms', sets: 4, reps: '12 reps', durationMin: 8, completed: false, caloriesBurned: 60, difficulty: 'Medium' },
      { id: 'e5', name: 'Push-up Variations', muscleGroup: 'Chest', sets: 4, reps: '15 reps', durationMin: 10, completed: false, caloriesBurned: 90, difficulty: 'Medium' },
      { id: 'e6', name: 'Resistance Band Rows', muscleGroup: 'Back', sets: 3, reps: '15 reps', durationMin: 10, completed: false, caloriesBurned: 80, difficulty: 'Easy' },
      { id: 'e7', name: 'Plank Holds & Mountain Climbers', muscleGroup: 'Core', sets: 3, reps: '60 sec', durationMin: 12, completed: false, caloriesBurned: 80, difficulty: 'Hard' }
    ]
  },
  {
    id: 'w3',
    title: 'Desk Break Mobility & Neck Relief',
    day: 'Tomorrow',
    category: 'Recovery',
    durationMinutes: 15,
    caloriesBurned: 90,
    completed: false,
    color: '#E8F8D8',
    exercises: [
      { id: 'e8', name: 'Seated Spine Twists', muscleGroup: 'Core', sets: 3, reps: '30 sec', completed: false, caloriesBurned: 20, difficulty: 'Easy' },
      { id: 'e9', name: 'Neck & Trapeze Rolls', muscleGroup: 'Shoulders', sets: 3, reps: '45 sec', completed: false, caloriesBurned: 20, difficulty: 'Easy' },
      { id: 'e10', name: 'Doorway Chest Opener', muscleGroup: 'Chest', sets: 3, reps: '45 sec', completed: false, caloriesBurned: 25, difficulty: 'Easy' }
    ]
  }
];

export const INITIAL_ANALYTICS: AnalyticsDay[] = [
  { day: '2026-07-27', shortDay: 'Mon', caloriesIn: 1980, caloriesOut: 2350, waterIntake: 2200, weight: 65.2, steps: 9420, sleepHours: 7.5, activeMinutes: 42 },
  { day: '2026-07-28', shortDay: 'Tue', caloriesIn: 2150, caloriesOut: 2420, waterIntake: 2600, weight: 65.0, steps: 10850, sleepHours: 8.0, activeMinutes: 55 },
  { day: '2026-07-29', shortDay: 'Wed', caloriesIn: 1890, caloriesOut: 2180, waterIntake: 2100, weight: 64.9, steps: 8300, sleepHours: 7.2, activeMinutes: 35 },
  { day: '2026-07-30', shortDay: 'Thu', caloriesIn: 2050, caloriesOut: 2510, waterIntake: 2800, weight: 64.7, steps: 11200, sleepHours: 7.8, activeMinutes: 60 },
  { day: '2026-07-31', shortDay: 'Fri', caloriesIn: 2210, caloriesOut: 2300, waterIntake: 2400, weight: 64.6, steps: 9900, sleepHours: 8.2, activeMinutes: 48 },
  { day: '2026-08-01', shortDay: 'Sat', caloriesIn: 1920, caloriesOut: 2250, waterIntake: 2300, weight: 64.5, steps: 8750, sleepHours: 8.5, activeMinutes: 40 },
  { day: '2026-08-02', shortDay: 'Sun', caloriesIn: 1790, caloriesOut: 2100, waterIntake: 1750, weight: 64.5, steps: 7600, sleepHours: 7.9, activeMinutes: 30 }
];

export const INITIAL_GOALS: Goal[] = [
  { id: 'g1', title: 'Daily Hydration Target', category: 'Hydration', current: 1750, target: 2500, unit: 'ml', badgeIcon: '💧', completed: false, color: '#D8ECFF' },
  { id: 'g2', title: 'Daily Walking Stride', category: 'Lifestyle', current: 7600, target: 10000, unit: 'steps', badgeIcon: '👟', completed: false, color: '#E8F8D8' },
  { id: 'g3', title: 'Protein Intake (120g)', category: 'Nutrition', current: 124, target: 120, unit: 'g', badgeIcon: '🥚', completed: true, color: '#FFE0E8' },
  { id: 'g4', title: 'Night Sleep Rest', category: 'Mindfulness', current: 7.9, target: 8.0, unit: 'hrs', badgeIcon: '🌙', completed: false, color: '#CDB4FF' },
  { id: 'g5', title: 'Home Meal Prep Streak', category: 'Lifestyle', current: 5, target: 7, unit: 'days', badgeIcon: '🍳', completed: false, color: '#FFF4D6' }
];

export const INITIAL_BADGES: AchievementBadge[] = [
  { id: 'b1', title: 'Hydration Hero', description: 'Hit 2.5L water goal for 5 days straight', icon: '🌊', unlocked: true, unlockedDate: 'Yesterday', category: 'Hydration' },
  { id: 'b2', title: 'Matcha Master', description: 'Logged 10 healthy breakfast bowls', icon: '🍵', unlocked: true, unlockedDate: '3 days ago', category: 'Nutrition' },
  { id: 'b3', title: '10k Daily Stride', description: 'Walked 10,000 steps in a single day', icon: '🏃‍♀️', unlocked: true, unlockedDate: 'Jul 30', category: 'Fitness' },
  { id: 'b4', title: 'Zen Stretch Warrior', description: 'Completed 5 recovery stretches during busy weeks', icon: '🧘', unlocked: false, category: 'Mindfulness' },
  { id: 'b5', title: 'Macro Maestro', description: 'Hit exact protein target 7 days in a row', icon: '🎯', unlocked: false, category: 'Nutrition' }
];

export const INITIAL_CHAT_MESSAGES: AiChatMessage[] = [
  {
    id: 'c1',
    sender: 'ai',
    text: "Hello Max! 🌿 I noticed you've hit 124g of protein today and completed your morning outdoor run. How are you feeling for the rest of your day?",
    timestamp: '09:15 AM'
  },
  {
    id: 'c2',
    sender: 'user',
    text: 'Can you recommend a quick high-protein snack for between busy work sessions?',
    timestamp: '09:16 AM'
  },
  {
    id: 'c3',
    sender: 'ai',
    text: 'Here is a quick 5-minute recipe packed with 26g protein!',
    timestamp: '09:16 AM',
    cardType: 'diet',
    cardData: {
      title: 'Blueberry Almond Crisp Shake',
      calories: 280,
      protein: '26g',
      carbs: '22g',
      fat: '8g',
      prepTime: '4 mins',
      ingredients: ['1 scoop Vanilla Whey / Plant Protein', '1 cup Unsweetened Almond Milk', '1/2 cup Frozen Blueberries', '1 tbsp Almond Butter', 'Handful Ice']
    }
  }
];

export const MUSCLE_HEATMAP_DATA = [
  { muscle: 'Chest', status: 'Trained yesterday', completedSets: 17, targetSets: 20, intensity: 85, color: '#FF8F6B' },
  { muscle: 'Legs', status: 'Trained 3 days ago', completedSets: 12, targetSets: 20, intensity: 60, color: '#D8ECFF' },
  { muscle: 'Core', status: 'Trained today', completedSets: 14, targetSets: 18, intensity: 78, color: '#FFE0E8' },
  { muscle: 'Back', status: 'Rest day', completedSets: 7, targetSets: 20, intensity: 35, color: '#E8F8D8' },
  { muscle: 'Arms', status: 'Scheduled tomorrow', completedSets: 11, targetSets: 20, intensity: 55, color: '#CDB4FF' },
  { muscle: 'Shoulders', status: 'Last trained 5 days ago', completedSets: 6, targetSets: 20, intensity: 30, color: '#FFF4D6' }
];
