import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import { ThemeProvider } from './context/ThemeContext';
import { Sidebar } from './components/layout/Sidebar';
import { AiPanel } from './components/layout/AiPanel';
import { MobileNav } from './components/layout/MobileNav';
import { TopHeader } from './components/layout/TopHeader';

import { Dashboard } from './pages/Dashboard';
import { WellnessJourney } from './pages/WellnessJourney';
import { Nutrition } from './pages/Nutrition';
import { WorkoutPlanner } from './pages/WorkoutPlanner';
import { Analytics } from './pages/Analytics';
import { AiCoach } from './pages/AiCoach';
import { Goals } from './pages/Goals';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';

export default function App() {
  return (
    <ThemeProvider>
      <AppProvider>
        <Router>
          <div className="min-h-screen bg-white dark:bg-[#121417] flex flex-col lg:flex-row text-black dark:text-[#F3F4F6] font-sans antialiased selection:bg-[#FFE0E8] transition-colors duration-300">
            {/* Desktop Left Sidebar (20%) */}
            <Sidebar />

            {/* Main Content View (60%) */}
            <main className="flex-1 w-full lg:w-[60%] min-h-screen p-4 sm:p-6 lg:p-8 pb-24 lg:pb-8 max-w-7xl mx-auto overflow-y-auto space-y-4">
              <TopHeader />
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/journey" element={<WellnessJourney />} />
                <Route path="/nutrition" element={<Nutrition />} />
                <Route path="/workouts" element={<WorkoutPlanner />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/ai-coach" element={<AiCoach />} />
                <Route path="/goals" element={<Goals />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/settings" element={<Settings />} />
              </Routes>
            </main>

            {/* Desktop Right AI Companion Panel (20%) */}
            <AiPanel />

            {/* Mobile Bottom Navigation */}
            <MobileNav />
          </div>
        </Router>
      </AppProvider>
    </ThemeProvider>
  );
}

