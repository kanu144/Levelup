import React, { useState, useMemo } from 'react';
import { Trophy, CheckCircle2, Lock, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { Habit } from '../types';

interface AchievementsProps {
  habits: Habit[];
}

interface Achievement {
  id: number;
  title: string;
  description: string;
  isUnlocked: boolean;
  progress: number;
  target: number;
}

export const Achievements: React.FC<AchievementsProps> = ({ habits }) => {
  const [search, setSearch] = useState('');

  // Calculate total completions across all habits
  const totalCompletions = useMemo(() => {
    return habits.reduce((acc, habit) => acc + habit.completedDates.length, 0);
  }, [habits]);

  // Generate 5,001 achievements
  const allAchievements = useMemo(() => {
    const achievements: Achievement[] = [];
    
    // Tiered completions: 1 to 5000
    for (let i = 1; i <= 5000; i++) {
      achievements.push({
        id: i,
        title: `Mastery Level ${i}`,
        description: `Complete a total of ${i} habit sessions.`,
        isUnlocked: totalCompletions >= i,
        progress: totalCompletions,
        target: i
      });
    }

    // Special achievement for reaching 5000
    achievements.push({
      id: 5001,
      title: "Ultimate Habit Master",
      description: "Complete 5000+ habit sessions. You are a legend!",
      isUnlocked: totalCompletions >= 5000,
      progress: totalCompletions,
      target: 5000
    });

    return achievements;
  }, [totalCompletions]);

  const filteredAchievements = useMemo(() => {
    if (!search) return allAchievements.slice(0, 100); // Show first 100 by default for performance
    return allAchievements.filter(a => 
      a.title.toLowerCase().includes(search.toLowerCase()) || 
      a.description.toLowerCase().includes(search.toLowerCase())
    ).slice(0, 100);
  }, [allAchievements, search]);

  const unlockedCount = allAchievements.filter(a => a.isUnlocked).length;

  return (
    <div className="space-y-6 pt-4">
      <section>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Awards</h2>
        <p className="text-slate-500 font-medium">
          {unlockedCount} of {allAchievements.length} unlocked
        </p>
      </section>

      {/* Progress Bar */}
      <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">Overall Progress</span>
          <span className="text-xs font-black text-indigo-600">
            {Math.round((unlockedCount / allAchievements.length) * 100)}%
          </span>
        </div>
        <div className="h-3 bg-slate-50 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${(unlockedCount / allAchievements.length) * 100}%` }}
            className="h-full bg-indigo-600 rounded-full"
          />
        </div>
      </section>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
        <input 
          type="text"
          placeholder="Search 5,000+ achievements..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl border-none shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none text-slate-800 font-medium"
        />
      </div>

      {/* Achievements List */}
      <div className="space-y-3">
        {filteredAchievements.map((achievement) => (
          <motion.div
            key={achievement.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`p-5 rounded-3xl border flex items-center gap-4 transition-all ${
              achievement.isUnlocked 
                ? 'bg-white border-indigo-100 shadow-sm' 
                : 'bg-slate-50 border-slate-100 opacity-60'
            }`}
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
              achievement.isUnlocked ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-200 text-slate-400'
            }`}>
              {achievement.isUnlocked ? <Trophy size={24} /> : <Lock size={20} />}
            </div>
            <div className="flex-1 min-w-0">
              <h4 className={`font-bold truncate ${achievement.isUnlocked ? 'text-slate-900' : 'text-slate-500'}`}>
                {achievement.title}
              </h4>
              <p className="text-xs text-slate-400 font-medium line-clamp-1">
                {achievement.description}
              </p>
            </div>
            {achievement.isUnlocked && (
              <CheckCircle2 size={20} className="text-emerald-500 shrink-0" />
            )}
          </motion.div>
        ))}
        
        {filteredAchievements.length === 0 && (
          <div className="text-center py-10">
            <p className="text-slate-400 font-medium">No achievements found matching "{search}"</p>
          </div>
        )}
        
        {allAchievements.length > 100 && !search && (
          <p className="text-center text-[10px] font-bold text-slate-300 uppercase tracking-widest pt-4">
            Showing first 100 achievements. Use search to find more.
          </p>
        )}
      </div>
    </div>
  );
};
