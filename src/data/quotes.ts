import { WellnessTip } from '../types';

export const WELLNESS_TIPS: WellnessTip[] = [
  // Nutrition (8)
  { id: 't1', text: 'Protein helps muscle recovery after exercise.', category: 'Nutrition' },
  { id: 't2', text: 'Pairing complex carbohydrates with protein stabilizes blood sugar.', category: 'Nutrition' },
  { id: 't3', text: 'Leafy greens supply essential vitamins and metabolic minerals.', category: 'Nutrition' },
  { id: 't4', text: 'Healthy fats aid hormone production and cellular health.', category: 'Nutrition' },
  { id: 't5', text: 'Dietary fiber supports healthy digestion and steady satiety.', category: 'Nutrition' },
  { id: 't6', text: 'Distributing protein evenly across meals optimizes muscle synthesis.', category: 'Nutrition' },
  { id: 't7', text: 'Whole foods provide nutrient-dense energy for daily tasks.', category: 'Nutrition' },
  { id: 't8', text: 'A balanced breakfast prevents midday energy slumps.', category: 'Nutrition' },

  // Hydration (8)
  { id: 't9', text: 'Hydration affects concentration and energy.', category: 'Hydration' },
  { id: 't10', text: 'Drinking water before meals aids digestive efficiency.', category: 'Hydration' },
  { id: 't11', text: 'Even 1% dehydration can decrease physical endurance.', category: 'Hydration' },
  { id: 't12', text: 'Replenish electrolytes during extended exercise sessions.', category: 'Hydration' },
  { id: 't13', text: 'Water in the morning reactivates hydration after sleep.', category: 'Hydration' },
  { id: 't14', text: 'Consistent fluid intake supports joint lubrication.', category: 'Hydration' },
  { id: 't15', text: 'Drink water regularly rather than waiting until thirsty.', category: 'Hydration' },
  { id: 't16', text: 'Hydration facilitates cellular nutrient transport.', category: 'Hydration' },

  // Sleep (8)
  { id: 't17', text: 'Sleep is essential for recovery and focus.', category: 'Sleep' },
  { id: 't18', text: 'A consistent sleep schedule stabilizes your circadian rhythm.', category: 'Sleep' },
  { id: 't19', text: 'Limiting screen exposure before bed improves melatonin production.', category: 'Sleep' },
  { id: 't20', text: 'A cool room temperature enhances deep slow-wave sleep.', category: 'Sleep' },
  { id: 't21', text: 'Avoiding heavy night meals reduces sleep fragmentation.', category: 'Sleep' },
  { id: 't22', text: '7 to 8 hours of sleep strengthens immune resistance.', category: 'Sleep' },
  { id: 't23', text: 'A unwinding evening routine signals rest to your nervous system.', category: 'Sleep' },
  { id: 't24', text: 'Morning daylight exposure regulates your internal biological clock.', category: 'Sleep' },

  // Fitness (8)
  { id: 't25', text: 'Progressive resistance stimulates muscle adaptation.', category: 'Fitness' },
  { id: 't26', text: 'Compound exercises engage multiple major muscle groups.', category: 'Fitness' },
  { id: 't27', text: 'Short brisk walks improve cardiovascular circulation.', category: 'Fitness' },
  { id: 't28', text: 'Maintaining proper exercise posture reduces injury risks.', category: 'Fitness' },
  { id: 't29', text: 'Taking 10,000 daily steps promotes aerobic conditioning.', category: 'Fitness' },
  { id: 't30', text: 'Core stability exercises protect lower back health.', category: 'Fitness' },
  { id: 't31', text: 'Dynamic warmups prepare tendons for exercise intensity.', category: 'Fitness' },
  { id: 't32', text: 'Regular exercise improves insulin sensitivity and health.', category: 'Fitness' },

  // Recovery (9)
  { id: 't33', text: 'Active recovery increases blood circulation to healing tissues.', category: 'Recovery' },
  { id: 't34', text: 'Post-workout stretching restores muscle fiber flexibility.', category: 'Recovery' },
  { id: 't35', text: 'Rest days allow muscle tissue repair and prevent overtraining.', category: 'Recovery' },
  { id: 't36', text: 'Self-myofascial release eases localized muscle tightness.', category: 'Recovery' },
  { id: 't37', text: 'Deep diaphragmatic breathing lowers physiological stress.', category: 'Recovery' },
  { id: 't38', text: 'Post-exercise protein and carbohydrates restore muscle glycogen.', category: 'Recovery' },
  { id: 't39', text: 'Alternating hot and cold water stimulates lymphatic drainage.', category: 'Recovery' },
  { id: 't40', text: 'Monitoring physical fatigue protects against performance drops.', category: 'Recovery' },
  { id: 't41', text: 'Dietary magnesium promotes muscle relaxation during rest.', category: 'Recovery' },

  // Lifestyle (9)
  { id: 't42', text: 'Small habits create long-term results.', category: 'Lifestyle' },
  { id: 't43', text: 'Brief 5-minute movement breaks counter prolonged sitting.', category: 'Lifestyle' },
  { id: 't44', text: 'Setting clear work-rest boundaries prevents cognitive fatigue.', category: 'Lifestyle' },
  { id: 't45', text: 'Outdoor sunlight exposure supports Vitamin D synthesis.', category: 'Lifestyle' },
  { id: 't46', text: 'Mindful meal pacing improves digestive satisfaction.', category: 'Lifestyle' },
  { id: 't47', text: 'Tracking daily wellness metrics helps identify trends.', category: 'Lifestyle' },
  { id: 't48', text: 'Ergonomic posture reduces spinal and cervical pressure.', category: 'Lifestyle' },
  { id: 't49', text: 'Batching meal preparation supports healthier nutritional choices.', category: 'Lifestyle' },
  { id: 't50', text: 'Balanced daily routines foster mental clarity and stamina.', category: 'Lifestyle' },
];

export const WELLNESS_QUOTES = WELLNESS_TIPS;

export function getDailyTip(): WellnessTip {
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const day = today.getDate();
  const dateHash = year * 365 + month * 31 + day;
  const index = dateHash % WELLNESS_TIPS.length;
  return WELLNESS_TIPS[index];
}

export const getDailyQuote = getDailyTip;

export function getRandomTip(category?: WellnessTip['category']): WellnessTip {
  const list = category 
    ? WELLNESS_TIPS.filter((q) => q.category === category)
    : WELLNESS_TIPS;
  const randomIndex = Math.floor(Math.random() * list.length);
  return list[randomIndex] || WELLNESS_TIPS[0];
}

export const getRandomQuote = getRandomTip;
