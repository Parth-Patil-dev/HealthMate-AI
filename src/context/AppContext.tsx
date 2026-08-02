import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { UserProfile, MealItem, WorkoutPlan, AnalyticsDay, Goal, AchievementBadge, AiChatMessage, MacroData } from '../types';
import { INITIAL_USER, INITIAL_MEALS, INITIAL_WORKOUTS, INITIAL_ANALYTICS, INITIAL_GOALS, INITIAL_BADGES, INITIAL_CHAT_MESSAGES } from '../data/mockData';

interface AppContextType {
  user: UserProfile;
  meals: MealItem[];
  workouts: WorkoutPlan[];
  analytics: AnalyticsDay[];
  goals: Goal[];
  badges: AchievementBadge[];
  chatMessages: AiChatMessage[];
  macroTotals: MacroData;
  caloriesConsumed: number;
  caloriesBurned: number;
  addWater: (amountMl: number) => void;
  logMeal: (meal: Omit<MealItem, 'id'>) => void;
  deleteMeal: (id: string) => void;
  toggleExercise: (workoutId: string, exerciseId: string) => void;
  logWorkout: (workout: Omit<WorkoutPlan, 'id'>) => void;
  toggleGoal: (goalId: string) => void;
  addGoal: (goal: Omit<Goal, 'id' | 'completed'>) => void;
  logWeight: (weight: number) => void;
  sendAiMessage: (promptText: string) => void;
  updateUserProfile: (updates: Partial<UserProfile>) => void;
  triggerConfetti: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile>(INITIAL_USER);
  const [meals, setMeals] = useState<MealItem[]>(INITIAL_MEALS);
  const [workouts, setWorkouts] = useState<WorkoutPlan[]>(INITIAL_WORKOUTS);
  const [analytics, setAnalytics] = useState<AnalyticsDay[]>(INITIAL_ANALYTICS);
  const [goals, setGoals] = useState<Goal[]>(INITIAL_GOALS);
  const [badges, setBadges] = useState<AchievementBadge[]>(INITIAL_BADGES);
  const [chatMessages, setChatMessages] = useState<AiChatMessage[]>(INITIAL_CHAT_MESSAGES);

  const triggerConfetti = () => {
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#D8ECFF', '#E8F8D8', '#FFE0E8', '#FF8F6B', '#CDB4FF']
      });
    } catch (e) {
      console.log('Confetti effect');
    }
  };

  // Calculate total consumed calories
  const caloriesConsumed = meals.reduce((acc, m) => acc + m.calories, 0);

  // Calculate total burned calories from completed workout exercises
  const caloriesBurned = workouts.reduce((total, w) => {
    const workoutBurn = w.exercises.reduce((exTotal, ex) => ex.completed ? exTotal + ex.caloriesBurned : exTotal, 0);
    return total + workoutBurn;
  }, 0);

  // Macro Totals
  const macroTotals: MacroData = {
    protein: {
      current: meals.reduce((acc, m) => acc + m.protein, 0),
      target: 120
    },
    carbs: {
      current: meals.reduce((acc, m) => acc + m.carbs, 0),
      target: 210
    },
    fat: {
      current: meals.reduce((acc, m) => acc + m.fat, 0),
      target: 65
    }
  };

  const addWater = (amountMl: number) => {
    setUser(prev => {
      const nextIntake = Math.min(prev.waterGoalMl * 1.5, Math.max(0, prev.waterIntakeMl + amountMl));
      if (nextIntake >= prev.waterGoalMl && prev.waterIntakeMl < prev.waterGoalMl) {
        triggerConfetti();
      }
      return { ...prev, waterIntakeMl: nextIntake };
    });
  };

  const logMeal = (newMealData: Omit<MealItem, 'id'>) => {
    const newMeal: MealItem = {
      ...newMealData,
      id: 'm_' + Date.now()
    };
    setMeals(prev => [newMeal, ...prev]);
    setUser(prev => ({ ...prev, xp: prev.xp + 25 }));
  };

  const deleteMeal = (id: string) => {
    setMeals(prev => prev.filter(m => m.id !== id));
  };

  const toggleExercise = (workoutId: string, exerciseId: string) => {
    setWorkouts(prev => prev.map(w => {
      if (w.id !== workoutId) return w;
      const updatedExercises = w.exercises.map(ex => ex.id === exerciseId ? { ...ex, completed: !ex.completed } : ex);
      const allCompleted = updatedExercises.every(ex => ex.completed);
      return { ...w, exercises: updatedExercises, completed: allCompleted };
    }));
  };

  const logWorkout = (newWorkoutData: Omit<WorkoutPlan, 'id'>) => {
    const newW: WorkoutPlan = {
      ...newWorkoutData,
      id: 'w_' + Date.now()
    };
    setWorkouts(prev => [newW, ...prev]);
    setUser(prev => ({ ...prev, xp: prev.xp + 50 }));
    triggerConfetti();
  };

  const toggleGoal = (goalId: string) => {
    setGoals(prev => prev.map(g => {
      if (g.id !== goalId) return g;
      const nextComp = !g.completed;
      if (nextComp) triggerConfetti();
      return { ...g, completed: nextComp, current: nextComp ? g.target : Math.floor(g.target * 0.6) };
    }));
  };

  const addGoal = (goalData: Omit<Goal, 'id' | 'completed'>) => {
    const newG: Goal = {
      ...goalData,
      id: 'g_' + Date.now(),
      completed: false
    };
    setGoals(prev => [...prev, newG]);
  };

  const logWeight = (newWeight: number) => {
    setUser(prev => ({ ...prev, weight: newWeight }));
    setAnalytics(prev => {
      const todayIndex = prev.length - 1;
      const updated = [...prev];
      updated[todayIndex] = { ...updated[todayIndex], weight: newWeight };
      return updated;
    });
  };

  const updateUserProfile = (updates: Partial<UserProfile>) => {
    setUser(prev => ({ ...prev, ...updates }));
  };

  const sendAiMessage = (promptText: string) => {
    const userMsg: AiChatMessage = {
      id: 'msg_' + Date.now(),
      sender: 'user',
      text: promptText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);

    setTimeout(() => {
      let aiResponse: AiChatMessage = {
        id: 'msg_ai_' + Date.now(),
        sender: 'ai',
        text: '',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      const lower = promptText.toLowerCase();

      if (lower.includes('vegetarian') || lower.includes('2200') || lower.includes('diet')) {
        aiResponse.text = "Here is a balanced 2200-calorie High-Protein Vegetarian Meal Plan designed for clean fueling and easy meal prep!";
        aiResponse.cardType = 'diet';
        aiResponse.cardData = {
          title: '2200-Cal High-Protein Vegetarian Fuel Plan',
          calories: 2210,
          protein: '118g',
          carbs: '240g',
          fat: '68g',
          meals: [
            'Breakfast: Tofu Scramble with Spinach & Avocado Toast (520 kcal, 32g P)',
            'Lunch: Quinoa, Chickpea & Feta Power Bowl (610 kcal, 28g P)',
            'Snack: Greek Yogurt, Honey & Granola Bowl (320 kcal, 22g P)',
            'Dinner: Lentil & Sweet Potato Curry with Brown Rice (760 kcal, 36g P)'
          ]
        };
      } else if (lower.includes('chest') || lower.includes('workout') || lower.includes('push')) {
        aiResponse.text = "Here is an optimized Upper Body & Chest Sculpt workout designed for home or gym setups!";
        aiResponse.cardType = 'workout';
        aiResponse.cardData = {
          title: 'Chest & Core Blast Workout',
          duration: '30 mins',
          caloriesBurned: '260 kcal',
          exercises: [
            'Elevated Feet Push-Ups (3 sets x 12 reps)',
            'Bench & Chair Dips (3 sets x 15 reps)',
            'Resistance Band Chest Flyes (4 sets x 15 reps)',
            'Plank to Push-up Transitions (3 sets x 45 sec)'
          ]
        };
      } else if (lower.includes('protein') || lower.includes('how much')) {
        aiResponse.text = `So far today, you have logged ${macroTotals.protein.current}g of protein out of your 120g target (${Math.round((macroTotals.protein.current / 120) * 100)}% complete). You are in great shape for recovery!`;
        aiResponse.cardType = 'macro';
        aiResponse.cardData = {
          logged: `${macroTotals.protein.current}g`,
          target: '120g',
          remaining: `${Math.max(0, 120 - macroTotals.protein.current)}g`,
          topSource: 'Matcha Protein Oats & Herb Grilled Chicken'
        };
      } else if (lower.includes('fat-loss') || lower.includes('weight')) {
        aiResponse.text = "I've created a customized 4-week Fat Loss & Energy Boost Plan focusing on moderate deficit and strength preservation!";
        aiResponse.cardType = 'insight';
        aiResponse.cardData = {
          headline: '4-Week Fat Loss & Energy Strategy',
          keyPoints: [
            'Maintain 300 kcal deficit (target ~1800-1900 kcal/day)',
            'Prioritize 1.8g protein per kg body weight (~115g/day)',
            'Aim for 9,000+ daily steps throughout your day',
            'Drink 2.5L water daily to reduce phantom hunger'
          ]
        };
      } else {
        aiResponse.text = `I'm here to support your wellness goals, Alex! Based on your current stats, you're on a ${user.streakDays}-day streak with a ${user.healthScore} health score. Feel free to ask for meal ideas, home workouts, or recovery advice anytime. 🌿`;
      }

      setChatMessages(prev => [...prev, aiResponse]);
    }, 600);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        meals,
        workouts,
        analytics,
        goals,
        badges,
        chatMessages,
        macroTotals,
        caloriesConsumed,
        caloriesBurned,
        addWater,
        logMeal,
        deleteMeal,
        toggleExercise,
        logWorkout,
        toggleGoal,
        addGoal,
        logWeight,
        sendAiMessage,
        updateUserProfile,
        triggerConfetti
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
