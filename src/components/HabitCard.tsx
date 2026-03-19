import React from 'react';
import { Check, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Habit } from '../types';
import { getTodayStr } from '../utils';

interface HabitCardProps {
  habit: Habit;
  onToggle: (id: string) => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({ habit, onToggle }) => {
  const isCompleted = habit.completedDates.includes(getTodayStr());

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      whileTap={{ scale: 0.98 }}
      className={`p-4 rounded-2xl mb-3 flex items-center justify-between transition-all duration-300 ${
        isCompleted ? 'bg-white border-slate-100' : 'bg-white border-transparent'
      } border shadow-sm`}
    >
      <div className="flex items-center gap-4">
        <div 
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-inner"
          style={{ backgroundColor: `${habit.color}20` }}
        >
          {habit.emoji}
        </div>
        <div>
          <h3 className={`font-semibold text-slate-800 ${isCompleted ? 'line-through opacity-50' : ''}`}>
            {habit.name}
          </h3>
          <div className="flex items-center gap-1 text-orange-500 font-bold text-sm">
            <Flame size={14} fill="currentColor" />
            <span>{habit.streak} day streak</span>
          </div>
        </div>
      </div>

      <button
        onClick={() => onToggle(habit.id)}
        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
          isCompleted 
            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200' 
            : 'bg-slate-100 text-slate-300 hover:bg-slate-200'
        }`}
      >
        <AnimatePresence mode="wait">
          {isCompleted ? (
            <motion.div
              key="check"
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0, rotate: 45 }}
            >
              <Check size={18} strokeWidth={3} />
            </motion.div>
          ) : null}
        </AnimatePresence>
      </button>
    </motion.div>
  );
};
