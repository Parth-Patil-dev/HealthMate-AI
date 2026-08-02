import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Scale, Target, Edit3, Check } from 'lucide-react';

export const WeightGaugeCard: React.FC = () => {
  const { user, logWeight } = useApp();
  const [isEditing, setIsEditing] = useState(false);
  const [tempWeight, setTempWeight] = useState(user.weight.toString());

  const current = user.weight;
  const target = user.targetWeight;
  const diff = (current - target).toFixed(1);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(tempWeight);
    if (!isNaN(parsed) && parsed > 30 && parsed < 200) {
      logWeight(parsed);
      setIsEditing(false);
    }
  };

  return (
    <div className="soft-card soft-card-hover p-6 bg-white dark:bg-[#20252B] border-[#E5E7EB] dark:border-[#2D333B] relative overflow-hidden flex flex-col justify-between h-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-[#CDB4FF] dark:bg-purple-950/80 flex items-center justify-center text-purple-800 dark:text-[#C39BD3] shadow-sm">
            <Scale className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-[#1F2937] dark:text-[#F3F4F6]">Weight Gauge</h3>
            <p className="text-xs text-gray-500 dark:text-[#A0AEC0] font-medium">Target: {target} {user.unitWeight}</p>
          </div>
        </div>

        <button
          onClick={() => setIsEditing(!isEditing)}
          className="p-2 rounded-2xl bg-[#FAFAFA] dark:bg-[#1B1F24] hover:bg-purple-50 dark:hover:bg-purple-950/50 text-purple-700 dark:text-[#C39BD3] transition-colors border border-purple-100 dark:border-purple-900/40"
        >
          <Edit3 className="w-4 h-4" />
        </button>
      </div>

      {isEditing ? (
        <form onSubmit={handleSave} className="my-4 flex items-center gap-2">
          <input
            type="number"
            step="0.1"
            value={tempWeight}
            onChange={(e) => setTempWeight(e.target.value)}
            className="w-full px-3 py-2 rounded-2xl bg-[#FAFAFA] dark:bg-[#1B1F24] border border-purple-200 dark:border-purple-800/60 text-sm font-bold text-[#1F2937] dark:text-[#F3F4F6] text-center focus:outline-none"
            autoFocus
          />
          <button
            type="submit"
            className="p-2.5 rounded-2xl bg-[#CDB4FF] dark:bg-purple-900/80 text-purple-900 dark:text-purple-200 font-bold hover:opacity-90 transition-opacity"
          >
            <Check className="w-4 h-4" />
          </button>
        </form>
      ) : (
        <div className="my-3 flex items-center justify-around">
          <div className="text-center">
            <div className="text-3xl font-black text-[#1F2937] dark:text-[#F3F4F6] tracking-tight">
              {current} <span className="text-sm font-bold text-gray-400 dark:text-[#A0AEC0]">{user.unitWeight}</span>
            </div>
            <span className="text-[11px] font-bold text-purple-700 dark:text-[#C39BD3] bg-[#CDB4FF]/40 dark:bg-purple-950/80 px-2.5 py-0.5 rounded-full inline-block mt-1">
              {parseFloat(diff) > 0 ? `${diff} kg to target` : 'Target Met! 🎉'}
            </span>
          </div>

          <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#CDB4FF] to-[#FFE0E8] dark:from-purple-800 dark:to-rose-800 p-1 flex items-center justify-center shadow-inner">
            <div className="w-full h-full bg-white dark:bg-[#20252B] rounded-full flex flex-col items-center justify-center text-center">
              <Target className="w-4 h-4 text-purple-600 dark:text-[#C39BD3] mb-0.5" />
              <span className="text-[10px] font-extrabold text-[#1F2937] dark:text-[#F3F4F6]">{target} {user.unitWeight}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
