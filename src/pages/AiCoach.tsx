import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Bot, Send, Sparkles, User, Utensils, Dumbbell, Lightbulb, ChevronRight, Check } from 'lucide-react';

export const AiCoach: React.FC = () => {
  const { chatMessages, sendAiMessage, logMeal, triggerConfetti } = useApp();
  const [inputText, setInputText] = useState('');

  const promptExamples = [
    'Generate a 2200-calorie vegetarian diet.',
    'Suggest a chest workout.',
    'How much protein did I eat?',
    'Create a fat-loss plan.'
  ];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendAiMessage(inputText);
    setInputText('');
  };

  const handleApplyDietCard = (data: any) => {
    logMeal({
      name: data.title || 'AI Vegetarian Fuel',
      calories: 520,
      protein: 32,
      carbs: 58,
      fat: 14,
      category: 'Lunch',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      icon: '🥗'
    });
    triggerConfetti();
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-3xl bg-[#FF8F6B] text-white flex items-center justify-center shadow-md">
            <Bot className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-black text-app-primary tracking-tight">AI Wellness Coach</h1>
            <p className="text-xs text-app-secondary font-medium">Personalized diet, workout routines & daily wellness advice</p>
          </div>
        </div>
        <span className="text-xs font-bold text-amber-800 dark:text-[#F9E79F] bg-[#FFF4D6] dark:bg-amber-950/80 px-3 py-1.5 rounded-full flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-600 dark:text-[#F9E79F]" /> Always Active
        </span>
      </div>

      {/* Quick Prompt Suggestion Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2">
        {promptExamples.map((prompt) => (
          <button
            key={prompt}
            onClick={() => sendAiMessage(prompt)}
            className="px-4 py-2 rounded-2xl bg-app-card hover:bg-[#FFF4D6]/60 dark:hover:bg-amber-950/40 text-app-primary font-semibold text-xs border border-app-border shadow-2xs whitespace-nowrap transition-all hover:scale-105 shrink-0 flex items-center gap-1.5"
          >
            <Sparkles className="w-3 h-3 text-amber-500" />
            <span>{prompt}</span>
          </button>
        ))}
      </div>

      {/* Chat Messages Container */}
      <div className="soft-card p-6 min-h-[450px] flex flex-col justify-between space-y-4">
        <div className="space-y-4 overflow-y-auto max-h-[500px] pr-2">
          {chatMessages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
              >
                {/* Avatar */}
                <div
                  className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 shadow-xs text-sm font-bold ${
                    isUser ? 'bg-[#D8ECFF] dark:bg-blue-950/80 text-blue-800 dark:text-[#5DADE2]' : 'bg-[#FF8F6B] text-white'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-5 h-5" />}
                </div>

                {/* Bubble & Cards */}
                <div className={`max-w-[80%] space-y-3 ${isUser ? 'items-end text-right' : 'items-start'}`}>
                  <div
                    className={`p-4 rounded-[24px] text-xs font-medium leading-relaxed shadow-2xs ${
                      isUser
                        ? 'bg-[#3B82F6] text-white rounded-tr-none'
                        : 'bg-app-bg text-app-primary border border-app-border rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                    <div className={`text-[9px] mt-1.5 ${isUser ? 'text-blue-100' : 'text-app-secondary'}`}>
                      {msg.timestamp}
                    </div>
                  </div>

                  {/* Render Rich AI Card Types if present */}
                  {msg.cardType === 'diet' && msg.cardData && (
                    <div className="soft-card p-4 bg-app-card border border-emerald-100 dark:border-emerald-900/40 space-y-3 text-left">
                      <div className="flex items-center justify-between border-b border-app-border pb-2">
                        <div className="flex items-center gap-2">
                          <Utensils className="w-4 h-4 text-emerald-600 dark:text-[#7DCEA0]" />
                          <h4 className="text-xs font-bold text-app-primary">{msg.cardData.title}</h4>
                        </div>
                        <span className="text-[10px] font-bold text-emerald-800 dark:text-[#7DCEA0] bg-[#E8F8D8] dark:bg-emerald-950/80 px-2 py-0.5 rounded-full">
                          {msg.cardData.calories} kcal
                        </span>
                      </div>

                      {msg.cardData.meals ? (
                        <ul className="space-y-1.5 text-xs text-app-secondary font-medium">
                          {msg.cardData.meals.map((item: string, idx: number) => (
                            <li key={idx} className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="text-xs text-app-secondary font-medium">
                          Protein: {msg.cardData.protein} • Carbs: {msg.cardData.carbs} • Fat: {msg.cardData.fat}
                        </div>
                      )}

                      <button
                        onClick={() => handleApplyDietCard(msg.cardData)}
                        className="w-full py-2 rounded-2xl bg-[#E8F8D8] dark:bg-emerald-950/80 hover:bg-emerald-200 dark:hover:bg-emerald-900 text-emerald-900 dark:text-[#7DCEA0] font-bold text-xs transition-all shadow-2xs"
                      >
                        Add Meals to Today's Tracker (+25 XP)
                      </button>
                    </div>
                  )}

                  {msg.cardType === 'workout' && msg.cardData && (
                    <div className="soft-card p-4 bg-app-card border border-pink-100 dark:border-pink-900/40 space-y-3 text-left">
                      <div className="flex items-center justify-between border-b border-app-border pb-2">
                        <div className="flex items-center gap-2">
                          <Dumbbell className="w-4 h-4 text-pink-600 dark:text-[#F5B7B1]" />
                          <h4 className="text-xs font-bold text-app-primary">{msg.cardData.title}</h4>
                        </div>
                        <span className="text-[10px] font-bold text-pink-800 dark:text-[#F5B7B1] bg-[#FFE0E8] dark:bg-rose-950/80 px-2 py-0.5 rounded-full">
                          {msg.cardData.duration}
                        </span>
                      </div>

                      <ul className="space-y-1.5 text-xs text-app-secondary font-medium">
                        {msg.cardData.exercises?.map((ex: string, idx: number) => (
                          <li key={idx} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-pink-500 shrink-0" />
                            <span>{ex}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {msg.cardType === 'insight' && msg.cardData && (
                    <div className="soft-card p-4 bg-app-card border border-amber-100 dark:border-amber-900/40 space-y-2 text-left">
                      <div className="flex items-center gap-2 text-amber-800 dark:text-[#F9E79F] font-bold text-xs">
                        <Lightbulb className="w-4 h-4 text-amber-600 dark:text-[#F9E79F]" />
                        <span>{msg.cardData.headline}</span>
                      </div>
                      <ul className="space-y-1 text-xs text-app-secondary font-medium">
                        {msg.cardData.keyPoints?.map((pt: string, idx: number) => (
                          <li key={idx}>• {pt}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Chat Input Bar */}
        <form onSubmit={handleSend} className="relative pt-2 border-t border-app-border">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask AI Coach anything (e.g. 'Suggest a 20-min stretch')..."
            className="w-full pl-5 pr-12 py-3.5 rounded-2xl bg-app-bg border border-app-border text-sm text-app-primary placeholder:text-app-muted focus:outline-none focus:ring-2 focus:ring-[#FF8F6B]/50 font-medium"
          />
          <button
            type="submit"
            className="absolute right-2 top-4 p-2 rounded-xl bg-[#FF8F6B] text-white hover:opacity-90 transition-opacity shadow-sm"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
