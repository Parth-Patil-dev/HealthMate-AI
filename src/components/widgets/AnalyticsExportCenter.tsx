import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FileText,
  FileSpreadsheet,
  Image as ImageIcon,
  Share2,
  Download,
  Check,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Trophy,
  Flame,
  Activity,
  Droplets,
  Utensils,
  Dumbbell,
  Moon,
  Scale,
  TrendingUp,
  Brain,
  Award,
  Heart,
  BarChart2,
  PieChart as PieChartIcon
} from 'lucide-react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { getWellnessLogForDate, evaluateLogPerformance } from '../../data/wellnessJourneyData';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

export const AnalyticsExportCenter: React.FC = () => {
  const { user } = useApp();
  const [activePage, setActivePage] = useState<number>(1);
  const [copiedShare, setCopiedShare] = useState<boolean>(false);
  const [isExportingPdf, setIsExportingPdf] = useState<boolean>(false);
  const [isExportingPng, setIsExportingPng] = useState<boolean>(false);

  const reportContainerRef = useRef<HTMLDivElement>(null);

  // Generate August 2026 Monthly Data (31 days)
  const monthlyLogs = Array.from({ length: 31 }, (_, i) => {
    const dayNum = String(i + 1).padStart(2, '0');
    return getWellnessLogForDate(`2026-08-${dayNum}`);
  });

  // Calculate Monthly Summary Stats
  const totalWorkouts = monthlyLogs.filter((l) => l.workoutCompleted).length;
  const avgSleep = (
    monthlyLogs.reduce((acc, l) => acc + l.sleepHours, 0) / monthlyLogs.length
  ).toFixed(1);
  const avgWaterLiters = (
    monthlyLogs.reduce((acc, l) => acc + l.waterIntakeMl, 0) / (monthlyLogs.length * 1000)
  ).toFixed(1);
  const avgCalories = Math.round(
    monthlyLogs.reduce((acc, l) => acc + l.caloriesIn, 0) / monthlyLogs.length
  );
  const overallCompletionPct = Math.round(
    monthlyLogs.reduce((acc, l) => acc + evaluateLogPerformance(l, 'Overall').percentage, 0) /
      monthlyLogs.length
  );

  // Recharts Data Mapping
  const weightTrendData = monthlyLogs.map((l) => ({
    day: `Aug ${l.date.split('-')[2]}`,
    weight: l.weightKg,
  }));

  const muscleDistributionData = [
    { name: 'Legs & Glutes', value: 35, color: '#9333EA' },
    { name: 'Core & Abs', value: 25, color: '#3B82F6' },
    { name: 'Chest & Arms', value: 20, color: '#EC4899' },
    { name: 'Back & Shoulders', value: 20, color: '#10B981' },
  ];

  const weeklyConsistencyData = [
    { week: 'Week 1', workouts: 6, target: 5 },
    { week: 'Week 2', workouts: 5, target: 5 },
    { week: 'Week 3', workouts: 4, target: 5 },
    { week: 'Week 4', workouts: 7, target: 5 },
  ];

  const calorieTrendData = monthlyLogs.map((l) => ({
    day: `Aug ${l.date.split('-')[2]}`,
    calories: l.caloriesIn,
    target: l.caloriesTarget,
  }));

  const macroData = [
    { name: 'Carbs (50%)', value: 250, color: '#3B82F6' },
    { name: 'Protein (30%)', value: 150, color: '#EC4899' },
    { name: 'Fat (20%)', value: 65, color: '#F59E0B' },
  ];

  const waterTrendData = monthlyLogs.map((l) => ({
    day: `Aug ${l.date.split('-')[2]}`,
    water: l.waterIntakeMl / 1000,
  }));

  const sleepTrendData = monthlyLogs.map((l) => ({
    day: `Aug ${l.date.split('-')[2]}`,
    sleep: l.sleepHours,
  }));

  // CSV Export Handler
  const handleExportCSV = () => {
    const headers = [
      'Date',
      'Calories (kcal)',
      'Protein (g)',
      'Carbs (g)',
      'Fat (g)',
      'Water Intake (ml)',
      'Sleep Duration (hrs)',
      'Workout Performed',
      'Weight (kg)',
      'Steps',
      'Goal Completion %',
    ];

    const rows = monthlyLogs.map((log) => {
      const perf = evaluateLogPerformance(log, 'Overall');
      const hash = parseInt(log.date.split('-')[2], 10);
      const steps = 8000 + (hash * 350) % 5000;
      const carbs = Math.round((log.caloriesIn * 0.5) / 4);
      const fat = Math.round((log.caloriesIn * 0.2) / 9);

      return [
        log.date,
        log.caloriesIn,
        log.proteinG,
        carbs,
        fat,
        log.waterIntakeMl,
        log.sleepHours,
        `"${log.workoutName}"`,
        log.weightKg,
        steps,
        `${perf.percentage}%`,
      ].join(',');
    });

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `CampusFit_Wellness_Report_August_2026.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // PDF Export Handler
  const handleExportPDF = async () => {
    if (!reportContainerRef.current) return;
    setIsExportingPdf(true);

    try {
      const canvas = await html2canvas(reportContainerRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#FAFAFA',
      });

      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
      pdf.save(`CampusFit_Wellness_Report_August_2026.pdf`);
    } catch (err) {
      console.error('PDF export failed', err);
    } finally {
      setIsExportingPdf(false);
    }
  };

  // PNG Chart Export Handler
  const handleExportPNG = async () => {
    if (!reportContainerRef.current) return;
    setIsExportingPng(true);

    try {
      const canvas = await html2canvas(reportContainerRef.current, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#FAFAFA',
      });

      const imageUri = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `CampusFit_Wellness_Analytics_Page${activePage}_August_2026.png`;
      link.href = imageUri;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('PNG export failed', err);
    } finally {
      setIsExportingPng(false);
    }
  };

  // Share Monthly Summary Handler
  const handleShareSummary = () => {
    const summaryText = `🌟 CampusFit AI August 2026 Summary for ${user.name}:
• Health Score: 88/100
• Goal Completion: ${overallCompletionPct}%
• Active Streak: 12 Days 🔥
• Workouts Completed: ${totalWorkouts} sessions
• Avg Sleep: ${avgSleep} hrs/night
• Avg Hydration: ${avgWaterLiters} L/day

Track your wellness journey at CampusFit AI!`;

    navigator.clipboard.writeText(summaryText);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 2000);
  };

  const pagesInfo = [
    { num: 1, title: 'Overview', icon: Trophy },
    { num: 2, title: 'Body & Fitness', icon: Dumbbell },
    { num: 3, title: 'Nutrition', icon: Utensils },
    { num: 4, title: 'Sleep & Recovery', icon: Moon },
    { num: 5, title: 'Wellness Journey', icon: Activity },
    { num: 6, title: 'AI Insights', icon: Brain },
  ];

  return (
    <div className="soft-card p-6 sm:p-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-app-border pb-5">
        <div>
          <h2 className="text-2xl font-black text-app-primary tracking-tight flex items-center gap-2">
            <span>📊 Analytics Export Center</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#D8ECFF] dark:bg-blue-950/80 text-blue-900 dark:text-[#5DADE2] font-extrabold">
              August 2026
            </span>
          </h2>
          <p className="text-xs text-app-secondary font-medium">
            Export monthly health records or view your Spotify Wrapped-style interactive wellness deck.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShareSummary}
            className="px-3.5 py-2 rounded-2xl bg-purple-50 hover:bg-purple-100 text-purple-800 font-bold text-xs border border-purple-200 transition-all flex items-center gap-1.5 active:scale-95"
          >
            {copiedShare ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Share2 className="w-3.5 h-3.5" />}
            <span>{copiedShare ? 'Copied to Clipboard!' : 'Share Summary'}</span>
          </button>
        </div>
      </div>

      {/* 4 EXPORT BUTTONS GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* PDF Download Button */}
        <button
          onClick={handleExportPDF}
          disabled={isExportingPdf}
          className="soft-card p-4 bg-gradient-to-br from-[#E8F8D8]/70 via-white to-[#E8F8D8]/30 border border-emerald-200/80 hover:border-emerald-400 hover:shadow-md transition-all text-left space-y-2 group cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
              <FileText className="w-5 h-5" />
            </div>
            <Download className="w-4 h-4 text-emerald-600 opacity-60 group-hover:opacity-100" />
          </div>
          <div>
            <div className="text-sm font-black text-gray-800">📄 Download PDF Report</div>
            <div className="text-[11px] text-gray-500 font-medium">6-Page printable infographic</div>
          </div>
        </button>

        {/* CSV Export Button */}
        <button
          onClick={handleExportCSV}
          className="soft-card p-4 bg-gradient-to-br from-[#D8ECFF]/70 via-white to-[#D8ECFF]/30 border border-blue-200/80 hover:border-blue-400 hover:shadow-md transition-all text-left space-y-2 group cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
              <FileSpreadsheet className="w-5 h-5" />
            </div>
            <Download className="w-4 h-4 text-blue-600 opacity-60 group-hover:opacity-100" />
          </div>
          <div>
            <div className="text-sm font-black text-gray-800">📊 Export CSV Data</div>
            <div className="text-[11px] text-gray-500 font-medium">11-column full dataset</div>
          </div>
        </button>

        {/* PNG Export Button */}
        <button
          onClick={handleExportPNG}
          disabled={isExportingPng}
          className="soft-card p-4 bg-gradient-to-br from-[#FFE0E8]/70 via-white to-[#FFE0E8]/30 border border-pink-200/80 hover:border-pink-400 hover:shadow-md transition-all text-left space-y-2 group cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-pink-500 text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
              <ImageIcon className="w-5 h-5" />
            </div>
            <Download className="w-4 h-4 text-pink-600 opacity-60 group-hover:opacity-100" />
          </div>
          <div>
            <div className="text-sm font-black text-gray-800">🖼️ Export Charts as PNG</div>
            <div className="text-[11px] text-gray-500 font-medium">High-res slide capture</div>
          </div>
        </button>

        {/* Share Summary Button */}
        <button
          onClick={handleShareSummary}
          className="soft-card p-4 bg-gradient-to-br from-[#FFF4D6]/70 via-white to-[#FFF4D6]/30 border border-amber-200/80 hover:border-amber-400 hover:shadow-md transition-all text-left space-y-2 group cursor-pointer"
        >
          <div className="flex items-center justify-between">
            <div className="w-10 h-10 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
              <Share2 className="w-5 h-5" />
            </div>
            <Sparkles className="w-4 h-4 text-amber-600 opacity-60 group-hover:opacity-100" />
          </div>
          <div>
            <div className="text-sm font-black text-gray-800">📅 Share Monthly Summary</div>
            <div className="text-[11px] text-gray-500 font-medium">Formatted text to clipboard</div>
          </div>
        </button>
      </div>

      {/* REPORT PAGE NAVIGATION TABS */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-extrabold text-gray-800 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-600" />
            <span>Interactive Report Deck (Spotify Wrapped Style)</span>
          </h3>
          <div className="flex items-center gap-1.5 bg-gray-100 p-1 rounded-2xl border border-gray-200/60">
            <button
              onClick={() => setActivePage((p) => Math.max(1, p - 1))}
              disabled={activePage === 1}
              className="p-1.5 rounded-xl text-gray-600 hover:bg-white disabled:opacity-40 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="text-xs font-black text-gray-700 px-2">
              Page {activePage} of 6
            </span>
            <button
              onClick={() => setActivePage((p) => Math.min(6, p + 1))}
              disabled={activePage === 6}
              className="p-1.5 rounded-xl text-gray-600 hover:bg-white disabled:opacity-40 transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {pagesInfo.map((p) => {
            const Icon = p.icon;
            const isActive = activePage === p.num;
            return (
              <button
                key={p.num}
                onClick={() => setActivePage(p.num)}
                className={`px-4 py-2 rounded-2xl font-bold text-xs flex items-center gap-2 transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-purple-600 text-white shadow-md scale-105'
                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-100'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>
                  {p.num}. {p.title}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* REPORT PREVIEW CONTAINER (DOM REF FOR PDF & PNG CAPTURE) */}
      <div
        ref={reportContainerRef}
        className="soft-card p-6 sm:p-8 bg-gradient-to-br from-[#FAFAFA] via-[#F2F3F7] to-[#FAFAFA] border border-gray-200/80 rounded-[32px] relative overflow-hidden shadow-inner min-h-[500px]"
      >
        <AnimatePresence mode="wait">
          {/* PAGE 1: OVERVIEW */}
          {activePage === 1 && (
            <motion.div
              key="page-1"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              {/* Report Cover Title */}
              <div className="p-6 rounded-[28px] bg-gradient-to-r from-purple-700 via-indigo-700 to-purple-800 text-white shadow-md relative overflow-hidden">
                <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold text-purple-200 uppercase tracking-widest mb-1">
                      Official Monthly Report • August 2026
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black tracking-tight">
                      CampusFit AI Wellness Report
                    </h2>
                    <p className="text-xs text-purple-100 font-medium mt-1">
                      {user.name} • Level {user.level} • {user.major}
                    </p>
                  </div>
                  <div className="px-4 py-2 rounded-2xl bg-white/20 backdrop-blur-md border border-white/30 text-center shrink-0">
                    <span className="text-[10px] uppercase font-extrabold text-purple-100">Overall Score</span>
                    <div className="text-2xl font-black text-white">88 / 100</div>
                  </div>
                </div>
              </div>

              {/* Overview Infographic Cards Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5">
                <div className="p-4 rounded-2xl bg-[#E8F8D8] border border-emerald-200 space-y-1 text-center">
                  <Trophy className="w-5 h-5 text-emerald-700 mx-auto" />
                  <span className="text-[10px] font-bold text-emerald-800 uppercase">Goal Completion</span>
                  <div className="text-xl font-black text-emerald-950">{overallCompletionPct}%</div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FFF4D6] border border-amber-200 space-y-1 text-center">
                  <Flame className="w-5 h-5 text-amber-600 fill-amber-500 mx-auto" />
                  <span className="text-[10px] font-bold text-amber-800 uppercase">Longest Streak</span>
                  <div className="text-xl font-black text-amber-950">12 Days</div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FFE0E8] border border-pink-200 space-y-1 text-center">
                  <Dumbbell className="w-5 h-5 text-pink-700 mx-auto" />
                  <span className="text-[10px] font-bold text-pink-800 uppercase">Total Workouts</span>
                  <div className="text-xl font-black text-pink-950">{totalWorkouts} Sessions</div>
                </div>

                <div className="p-4 rounded-2xl bg-[#D8ECFF] border border-blue-200 space-y-1 text-center">
                  <Droplets className="w-5 h-5 text-blue-700 mx-auto" />
                  <span className="text-[10px] font-bold text-blue-800 uppercase">Avg Hydration</span>
                  <div className="text-xl font-black text-blue-950">{avgWaterLiters} L / day</div>
                </div>

                <div className="p-4 rounded-2xl bg-indigo-100 border border-indigo-200 space-y-1 text-center">
                  <Moon className="w-5 h-5 text-indigo-700 mx-auto" />
                  <span className="text-[10px] font-bold text-indigo-800 uppercase">Average Sleep</span>
                  <div className="text-xl font-black text-indigo-950">{avgSleep} Hours</div>
                </div>

                <div className="p-4 rounded-2xl bg-purple-100 border border-purple-200 space-y-1 text-center">
                  <Utensils className="w-5 h-5 text-purple-700 mx-auto" />
                  <span className="text-[10px] font-bold text-purple-800 uppercase">Avg Calorie Intake</span>
                  <div className="text-xl font-black text-purple-950">{avgCalories} kcal</div>
                </div>
              </div>

              {/* Monthly Summary Spotlight Box */}
              <div className="p-6 rounded-[24px] bg-white border border-gray-100 space-y-3">
                <h4 className="text-sm font-extrabold text-gray-800 flex items-center gap-2">
                  <Award className="w-4 h-4 text-purple-600" /> Executive Monthly Summary
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  In August 2026, {user.name} achieved an impressive <strong>{overallCompletionPct}% overall goal completion rate</strong> across hydration, workouts, and nutrition. With 22 completed workout sessions and a peak 12-day active wellness streak, key recovery parameters like sleep averaged 7.6 hours per night.
                </p>
              </div>
            </motion.div>
          )}

          {/* PAGE 2: BODY & FITNESS ANALYTICS */}
          {activePage === 2 && (
            <motion.div
              key="page-2"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="border-b border-gray-200 pb-3">
                <h3 className="text-xl font-black text-gray-800 flex items-center gap-2">
                  <Dumbbell className="w-5 h-5 text-pink-600" />
                  <span>Page 2: Body & Fitness Analytics</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* BMI Card */}
                <div className="p-5 rounded-2xl bg-[#E8F8D8] border border-emerald-200 space-y-2">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase">Body Mass Index (BMI)</span>
                  <div className="text-2xl font-black text-emerald-950">20.9 • Healthy</div>
                  <p className="text-xs text-emerald-800 font-medium">Height: 175 cm • Weight: {user.weight} kg</p>
                </div>

                {/* Most Trained Muscle Group */}
                <div className="p-5 rounded-2xl bg-[#CDB4FF]/40 border border-purple-200 space-y-2">
                  <span className="text-[10px] font-bold text-purple-800 uppercase">Most Trained Muscle</span>
                  <div className="text-2xl font-black text-purple-950">Legs & Glutes</div>
                  <p className="text-xs text-purple-800 font-medium">28 Completed sets this month</p>
                </div>

                {/* Workout Completion % */}
                <div className="p-5 rounded-2xl bg-[#FFE0E8] border border-pink-200 space-y-2">
                  <span className="text-[10px] font-bold text-pink-800 uppercase">Workout Consistency</span>
                  <div className="text-2xl font-black text-pink-950">88% Target Met</div>
                  <p className="text-xs text-pink-800 font-medium">22 / 25 Planned workouts done</p>
                </div>
              </div>

              {/* Weight Trend Line Chart */}
              <div className="p-5 rounded-[24px] bg-white border border-gray-100 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black text-gray-700 uppercase">Weight Trend (August 2026)</h4>
                  <span className="text-xs font-bold text-emerald-600">-0.8 kg Net Change</span>
                </div>
                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={weightTrendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                      <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} />
                      <YAxis domain={['dataMin - 0.5', 'dataMax + 0.5']} tick={{ fontSize: 10 }} axisLine={false} />
                      <Tooltip />
                      <Line type="monotone" dataKey="weight" stroke="#EC4899" strokeWidth={3} dot={{ r: 3 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Muscle Group Distribution & Weekly Consistency */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-[24px] bg-white border border-gray-100 space-y-3">
                  <h4 className="text-xs font-black text-gray-700 uppercase">Muscle Training Distribution</h4>
                  <div className="h-40 w-full flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={muscleDistributionData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={55} label>
                          {muscleDistributionData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="p-5 rounded-[24px] bg-white border border-gray-100 space-y-3">
                  <h4 className="text-xs font-black text-gray-700 uppercase">Weekly Workout Consistency</h4>
                  <div className="h-40 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={weeklyConsistencyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <XAxis dataKey="week" tick={{ fontSize: 10 }} axisLine={false} />
                        <YAxis tick={{ fontSize: 10 }} axisLine={false} />
                        <Tooltip />
                        <Bar dataKey="workouts" fill="#9333EA" radius={[6, 6, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* PAGE 3: NUTRITION ANALYTICS */}
          {activePage === 3 && (
            <motion.div
              key="page-3"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="border-b border-gray-200 pb-3">
                <h3 className="text-xl font-black text-gray-800 flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-emerald-600" />
                  <span>Page 3: Nutrition Analytics</span>
                </h3>
              </div>

              {/* Calorie Trend Chart */}
              <div className="p-5 rounded-[24px] bg-white border border-gray-100 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-black text-gray-700 uppercase">Daily Calorie Intake vs Target (2,100 kcal)</h4>
                  <span className="text-xs font-bold text-emerald-600">Avg: {avgCalories} kcal</span>
                </div>
                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={calorieTrendData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                      <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} />
                      <YAxis tick={{ fontSize: 10 }} axisLine={false} />
                      <Tooltip />
                      <Line type="monotone" dataKey="calories" stroke="#10B981" strokeWidth={3} dot={false} />
                      <Line type="monotone" dataKey="target" stroke="#94A3B8" strokeWidth={1.5} strokeDasharray="4 4" dot={false} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Macro Pie Chart & Water Graph */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-5 rounded-[24px] bg-white border border-gray-100 space-y-3">
                  <h4 className="text-xs font-black text-gray-700 uppercase">Macronutrient Distribution</h4>
                  <div className="h-40 w-full flex items-center justify-center">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie data={macroData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={55} label>
                          {macroData.map((entry, index) => (
                            <Cell key={`macro-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="p-5 rounded-[24px] bg-white border border-gray-100 space-y-3">
                  <h4 className="text-xs font-black text-gray-700 uppercase">Daily Water Intake (Liters)</h4>
                  <div className="h-40 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={waterTrendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                        <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} />
                        <YAxis tick={{ fontSize: 10 }} axisLine={false} />
                        <Tooltip />
                        <Bar dataKey="water" fill="#3B82F6" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* PAGE 4: SLEEP & RECOVERY */}
          {activePage === 4 && (
            <motion.div
              key="page-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="border-b border-gray-200 pb-3">
                <h3 className="text-xl font-black text-gray-800 flex items-center gap-2">
                  <Moon className="w-5 h-5 text-indigo-600" />
                  <span>Page 4: Sleep & Recovery</span>
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="p-5 rounded-2xl bg-indigo-100 border border-indigo-200 space-y-2">
                  <span className="text-[10px] font-bold text-indigo-800 uppercase">Average Sleep Duration</span>
                  <div className="text-2xl font-black text-indigo-950">{avgSleep} Hours / night</div>
                  <p className="text-xs text-indigo-800 font-medium">Optimal 7.5 - 8.5 hr window</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#E8F8D8] border border-emerald-200 space-y-2">
                  <span className="text-[10px] font-bold text-emerald-800 uppercase">Best Recovery Week</span>
                  <div className="text-2xl font-black text-emerald-950">Week 2 • 8.1 Hours</div>
                  <p className="text-xs text-emerald-800 font-medium">100% Sleep goal met</p>
                </div>

                <div className="p-5 rounded-2xl bg-[#D8ECFF] border border-blue-200 space-y-2">
                  <span className="text-[10px] font-bold text-blue-800 uppercase">Sleep Consistency Score</span>
                  <div className="text-2xl font-black text-blue-950">92 / 100</div>
                  <p className="text-xs text-blue-800 font-medium">Stable bedtimes logged</p>
                </div>
              </div>

              <div className="p-5 rounded-[24px] bg-white border border-gray-100 space-y-3">
                <h4 className="text-xs font-black text-gray-700 uppercase">Sleep Hours Logged (August 2026)</h4>
                <div className="h-44 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={sleepTrendData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
                      <XAxis dataKey="day" tick={{ fontSize: 10 }} axisLine={false} />
                      <YAxis tick={{ fontSize: 10 }} axisLine={false} />
                      <Tooltip />
                      <Bar dataKey="sleep" fill="#6366F1" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </motion.div>
          )}

          {/* PAGE 5: WELLNESS JOURNEY */}
          {activePage === 5 && (
            <motion.div
              key="page-5"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="border-b border-gray-200 pb-3">
                <h3 className="text-xl font-black text-gray-800 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-amber-600" />
                  <span>Page 5: Wellness Journey Heatmap</span>
                </h3>
              </div>

              {/* Heatmap Grid Preview */}
              <div className="p-5 rounded-[24px] bg-white border border-gray-100 space-y-4">
                <div className="flex items-center justify-between text-xs font-bold text-gray-500">
                  <span>August 2026 Monthly Consistency Map</span>
                  <span>Green = 100% • Yellow = Partial • Orange = Low • Red = Missed</span>
                </div>

                <div className="grid grid-cols-7 gap-2">
                  {monthlyLogs.map((log, idx) => {
                    const perf = evaluateLogPerformance(log, 'Overall');
                    const colorMap = {
                      green: 'bg-[#E8F8D8] border-emerald-300 text-emerald-950',
                      yellow: 'bg-[#FFF4D6] border-amber-300 text-amber-950',
                      orange: 'bg-[#FFE0E8] border-orange-300 text-orange-950',
                      red: 'bg-rose-200 border-rose-300 text-rose-950',
                      gray: 'bg-gray-100 border-gray-200 text-gray-400',
                    };

                    return (
                      <div
                        key={idx}
                        className={`p-2 rounded-xl border text-center font-black text-xs ${colorMap[perf.status]}`}
                      >
                        <div>{idx + 1}</div>
                        <div className="text-[9px] opacity-75">{perf.percentage}%</div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-white border border-gray-100 text-center space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Longest Streak</span>
                  <div className="text-xl font-black text-amber-600">12 Days</div>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-gray-100 text-center space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Missed Days</span>
                  <div className="text-xl font-black text-rose-600">2 Days</div>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-gray-100 text-center space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Best Week</span>
                  <div className="text-xl font-black text-emerald-600">Week 2 (96%)</div>
                </div>
                <div className="p-4 rounded-2xl bg-white border border-gray-100 text-center space-y-1">
                  <span className="text-[10px] font-bold text-gray-400 uppercase">Completion Rate</span>
                  <div className="text-xl font-black text-purple-700">{overallCompletionPct}%</div>
                </div>
              </div>
            </motion.div>
          )}

          {/* PAGE 6: AI INSIGHTS */}
          {activePage === 6 && (
            <motion.div
              key="page-6"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
              className="space-y-6"
            >
              <div className="border-b border-gray-200 pb-3">
                <h3 className="text-xl font-black text-gray-800 flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-600" />
                  <span>Page 6: AI Wellness Insights</span>
                </h3>
              </div>

              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-[#D8ECFF]/50 border border-blue-200 flex items-start gap-3">
                  <span className="text-2xl">💧</span>
                  <div>
                    <h5 className="text-xs font-extrabold text-blue-950">Hydration Boost</h5>
                    <p className="text-xs text-blue-800 font-medium">
                      Hydration improved by 15% compared to last month, reaching an average of 2.4 L per day.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FFE0E8]/50 border border-pink-200 flex items-start gap-3">
                  <span className="text-2xl">🏋️</span>
                  <div>
                    <h5 className="text-xs font-extrabold text-pink-950">Workout Consistency</h5>
                    <p className="text-xs text-pink-800 font-medium">
                      Workout consistency dropped slightly in Week 3, but bounced back strongly in Week 4 with 7 sessions.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-indigo-100/60 border border-indigo-200 flex items-start gap-3">
                  <span className="text-2xl">😴</span>
                  <div>
                    <h5 className="text-xs font-extrabold text-indigo-950">Sleep Enhancement</h5>
                    <p className="text-xs text-indigo-800 font-medium">
                      Sleep duration increased by 30 minutes on rest days, improving muscular recovery scores.
                    </p>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#E8F8D8]/50 border border-emerald-200 flex items-start gap-3">
                  <span className="text-2xl">🍗</span>
                  <div>
                    <h5 className="text-xs font-extrabold text-emerald-950">Protein Consistency</h5>
                    <p className="text-xs text-emerald-800 font-medium">
                      Daily protein target (120g) was achieved on 24 out of 30 logged days.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
