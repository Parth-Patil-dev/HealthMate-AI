import React from 'react';
import { useApp } from '../../context/AppContext';
import { Egg, Wheat, Cookie, PieChart } from 'lucide-react';

export const MacroBreakdownCard: React.FC = () => {
  const { macroTotals } = useApp();

  const macros = [
    {
      name: 'Protein',
      current: macroTotals.protein.current,
      target: macroTotals.protein.target,
      unit: 'g',
      color: 'bg-[#FF8F6B]',
      textColor: 'text-rose-700 dark:text-[#FF9F7A]',
      icon: '🥚'
    },
    {
      name: 'Carbs',
      current: macroTotals.carbs.current,
      target: macroTotals.carbs.target,
      unit: 'g',
      color: 'bg-[#3B82F6] dark:bg-[#5DADE2]',
      textColor: 'text-blue-700 dark:text-[#5DADE2]',
      icon: '🌾'
    },
    {
      name: 'Fats',
      current: macroTotals.fat.current,
      target: macroTotals.fat.target,
      unit: 'g',
      color: 'bg-[#F59E0B] dark:bg-[#F9E79F]',
      textColor: 'text-amber-700 dark:text-[#F9E79F]',
      icon: '🥑'
    }
  ];

  return (
    <div className="soft-card soft-card-hover card-nutrition p-6 relative overflow-hidden flex flex-col justify-between h-full">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-[#FFF4D6] dark:bg-amber-950/80 flex items-center justify-center text-amber-700 dark:text-[#F9E79F] shadow-sm">
            <PieChart className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-app-primary">Macro Breakdown</h3>
            <p className="text-xs text-app-secondary font-medium">Daily Nutrients</p>
          </div>
        </div>
      </div>

      <div className="space-y-3 my-1">
        {macros.map((m) => {
          const pct = Math.min(100, Math.round((m.current / m.target) * 100));
          return (
            <div key={m.name} className="space-y-1">
              <div className="flex items-center justify-between text-xs font-semibold">
                <span className="flex items-center gap-1.5 text-app-primary">
                  <span>{m.icon}</span> {m.name}
                </span>
                <span className={`font-bold ${m.textColor}`}>
                  {m.current} / {m.target}{m.unit} <span className="text-[10px] text-app-secondary">({pct}%)</span>
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-app-bg overflow-hidden">
                <div
                  className={`h-full ${m.color} rounded-full transition-all duration-700 ease-out`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
