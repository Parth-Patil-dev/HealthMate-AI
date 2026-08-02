import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Settings as SettingsIcon, Bell, Shield, Sliders, RefreshCw, Check, Palette } from 'lucide-react';
import { ThemeToggle } from '../components/common/ThemeToggle';

export const Settings: React.FC = () => {
  const { user, updateUserProfile, triggerConfetti } = useApp();
  const [saved, setSaved] = useState(false);

  const [dietPref, setDietPref] = useState(user.dietPreference);
  const [unitW, setUnitW] = useState(user.unitWeight);
  const [unitWater, setUnitWater] = useState(user.unitWater);
  const [dormSync, setDormSync] = useState(true);
  const [gymBuddy, setGymBuddy] = useState(true);
  const [calmNotifications, setCalmNotifications] = useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      dietPreference: dietPref,
      unitWeight: unitW,
      unitWater: unitWater
    });
    setSaved(true);
    triggerConfetti();
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black text-app-primary tracking-tight">App Settings & Preferences</h1>
          <p className="text-xs text-app-secondary font-medium">Customize units, theme, notifications & diet goals</p>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Theme & Appearance */}
        <div className="soft-card p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-app-primary flex items-center gap-2">
              <Palette className="w-5 h-5 text-[#FF8F6B]" />
              <span>Appearance & Theme</span>
            </h3>
            <span className="text-xs font-semibold text-app-secondary">
              Theme Preference
            </span>
          </div>

          <ThemeToggle variant="full" />
        </div>

        {/* Units Configuration */}
        <div className="soft-card p-6 space-y-4">
          <h3 className="text-base font-extrabold text-app-primary flex items-center gap-2">
            <Sliders className="w-5 h-5 text-blue-600 dark:text-[#5DADE2]" />
            <span>Unit Measurements</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-app-secondary mb-2">Weight Unit</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setUnitW('kg')}
                  className={`flex-1 py-2.5 rounded-2xl font-bold text-xs border transition-all ${
                    unitW === 'kg' ? 'bg-[#D8ECFF] dark:bg-blue-950/60 border-blue-300 dark:border-blue-800 text-blue-900 dark:text-[#5DADE2]' : 'bg-app-bg border-app-border text-app-secondary'
                  }`}
                >
                  Kilograms (kg)
                </button>
                <button
                  type="button"
                  onClick={() => setUnitW('lbs')}
                  className={`flex-1 py-2.5 rounded-2xl font-bold text-xs border transition-all ${
                    unitW === 'lbs' ? 'bg-[#D8ECFF] dark:bg-blue-950/60 border-blue-300 dark:border-blue-800 text-blue-900 dark:text-[#5DADE2]' : 'bg-app-bg border-app-border text-app-secondary'
                  }`}
                >
                  Pounds (lbs)
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-app-secondary mb-2">Water Unit</label>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setUnitWater('ml')}
                  className={`flex-1 py-2.5 rounded-2xl font-bold text-xs border transition-all ${
                    unitWater === 'ml' ? 'bg-[#D8ECFF] dark:bg-blue-950/60 border-blue-300 dark:border-blue-800 text-blue-900 dark:text-[#5DADE2]' : 'bg-app-bg border-app-border text-app-secondary'
                  }`}
                >
                  Milliliters (ml)
                </button>
                <button
                  type="button"
                  onClick={() => setUnitWater('oz')}
                  className={`flex-1 py-2.5 rounded-2xl font-bold text-xs border transition-all ${
                    unitWater === 'oz' ? 'bg-[#D8ECFF] dark:bg-blue-950/60 border-blue-300 dark:border-blue-800 text-blue-900 dark:text-[#5DADE2]' : 'bg-app-bg border-app-border text-app-secondary'
                  }`}
                >
                  Fluid Ounces (oz)
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Food Preferences */}
        <div className="soft-card p-6 space-y-4">
          <div>
            <h3 className="text-base font-extrabold text-app-primary flex items-center gap-2">
              <span>🥗 Food Preference</span>
            </h3>
            <p className="text-xs text-app-secondary font-medium mt-0.5">Select your dietary food habits</p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {['Vegetarian', 'Non-Vegetarian', 'Eggetarian', 'Vegan', 'Balanced'].map((diet) => (
              <button
                type="button"
                key={diet}
                onClick={() => setDietPref(diet as any)}
                className={`px-4 py-2.5 rounded-2xl font-bold text-xs border transition-all ${
                  dietPref === diet ? 'bg-[#E8F8D8] dark:bg-emerald-950/60 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-[#7DCEA0] scale-105' : 'bg-app-bg border-app-border text-app-secondary'
                }`}
              >
                {diet}
              </button>
            ))}
          </div>
        </div>

        {/* Wellness Modes & Notifications */}
        <div className="soft-card p-6 space-y-4">
          <h3 className="text-base font-extrabold text-app-primary flex items-center gap-2">
            <Bell className="w-5 h-5 text-amber-500" />
            <span>Smart Preferences & Notifications</span>
          </h3>

          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-2xl bg-app-bg">
              <div>
                <div className="text-xs font-bold text-app-primary">Auto-Meal Recipe Sync</div>
                <div className="text-[10px] text-app-secondary">Suggest recipes matching your available pantry items and diet preference</div>
              </div>
              <input
                type="checkbox"
                checked={dormSync}
                onChange={() => setDormSync(!dormSync)}
                className="w-5 h-5 rounded-md accent-emerald-500"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-app-bg">
              <div>
                <div className="text-xs font-bold text-app-primary">Workout & Stretch Reminders</div>
                <div className="text-[10px] text-app-secondary">Receive gentle nudges for outdoor jogs and posture stretches</div>
              </div>
              <input
                type="checkbox"
                checked={gymBuddy}
                onChange={() => setGymBuddy(!gymBuddy)}
                className="w-5 h-5 rounded-md accent-emerald-500"
              />
            </div>

            <div className="flex items-center justify-between p-3 rounded-2xl bg-app-bg">
              <div>
                <div className="text-xs font-bold text-app-primary">Calm Mindful Reminders</div>
                <div className="text-[10px] text-app-secondary">Soft Headspace-inspired hydration & stretch notifications</div>
              </div>
              <input
                type="checkbox"
                checked={calmNotifications}
                onChange={() => setCalmNotifications(!calmNotifications)}
                className="w-5 h-5 rounded-md accent-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-3.5 rounded-2xl bg-[#D8ECFF] dark:bg-blue-950/80 hover:bg-blue-200 dark:hover:bg-blue-900 text-blue-950 dark:text-[#5DADE2] font-extrabold text-sm shadow-sm transition-all flex items-center justify-center gap-2 border border-transparent dark:border-blue-900/50"
        >
          {saved ? (
            <>
              <Check className="w-4 h-4 text-emerald-600 dark:text-[#7DCEA0]" />
              <span>Settings Saved!</span>
            </>
          ) : (
            <span>Save Preferences</span>
          )}
        </button>
      </form>
    </div>
  );
};
