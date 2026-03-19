import React, { useState } from 'react';
import { AuthProvider, useAuth } from './AuthContext';
import { HabitProvider, useHabits } from './HabitContext';
import { Layout } from './components/Layout';
import { HabitCard } from './components/HabitCard';
import { AddHabitModal } from './components/AddHabitModal';
import { StatsChart } from './components/StatsChart';
import { AuthForm } from './components/AuthForm';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Achievements } from './components/Achievements';
import { Profile } from './components/Profile';
import { getWeeklyStats, getOverallCompletionRate } from './utils';
import { motion, AnimatePresence } from 'motion/react';
import { Flame, Target, Trophy } from 'lucide-react';

const AppContent: React.FC = () => {
  const { user, loading: authLoading } = useAuth();
  const { habits, loading: habitsLoading, addHabit, toggleHabit } = useHabits();
  const [activeTab, setActiveTab] = useState<'home' | 'stats' | 'achievements' | 'profile'>('home');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  if (authLoading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center max-w-[430px] mx-auto">
        <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!user) {
    return <AuthForm />;
  }

  const weeklyStats = getWeeklyStats(habits);
  const completionRate = getOverallCompletionRate(habits);
  const totalStreaks = habits.reduce((acc, h) => acc + h.streak, 0);

  return (
    <Layout 
      activeTab={activeTab} 
      setActiveTab={setActiveTab} 
      onAddClick={() => setIsAddModalOpen(true)}
    >
      <AnimatePresence mode="wait">
        {activeTab === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            className="space-y-8 pt-4"
          >
            {/* Welcome Section */}
            <section>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Today</h2>
              <p className="text-slate-500 font-medium">You have {habits.length} habits to master</p>
            </section>

            {/* Quick Stats */}
            <section className="grid grid-cols-2 gap-4">
              <div className="bg-indigo-600 p-5 rounded-3xl text-white shadow-lg shadow-indigo-100">
                <Flame className="mb-3" size={24} fill="currentColor" />
                <div className="text-2xl font-black">{totalStreaks}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest opacity-80">Total Streaks</div>
              </div>
              <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-sm">
                <Target className="mb-3 text-indigo-600" size={24} />
                <div className="text-2xl font-black text-slate-900">{completionRate}%</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Completion</div>
              </div>
            </section>

            {/* Habits List */}
            <section>
              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Your Habits</h3>
              {habits.length === 0 ? (
                <div className="bg-white p-10 rounded-3xl border border-dashed border-slate-200 text-center">
                  <p className="text-slate-400 font-medium">No habits yet. Tap the + button to start your journey!</p>
                </div>
              ) : (
                <div className="space-y-1">
                  {habits.map(habit => (
                    <HabitCard key={habit.id} habit={habit} onToggle={toggleHabit} />
                  ))}
                </div>
              )}
            </section>
          </motion.div>
        )}

        {activeTab === 'stats' && (
          <motion.div
            key="stats"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8 pt-4"
          >
            <section>
              <h2 className="text-3xl font-black text-slate-900 tracking-tight">Stats</h2>
              <p className="text-slate-500 font-medium">Your progress over time</p>
            </section>

            <StatsChart data={weeklyStats} />

            <section className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-amber-50 rounded-2xl flex items-center justify-center text-amber-500">
                  <Trophy size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Achievement</h4>
                  <p className="text-xs text-slate-500 font-medium">Keep going to unlock more!</p>
                </div>
              </div>
              
              <div className="space-y-6">
                {habits.map(habit => {
                  const rate = habit.completedDates.length > 0 
                    ? Math.round((habit.completedDates.length / 30) * 100) 
                    : 0;
                  return (
                    <div key={habit.id} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-slate-700 text-sm">{habit.name}</span>
                        <span className="text-xs font-black text-indigo-600">{rate}%</span>
                      </div>
                      <div className="h-2 bg-slate-50 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: `${rate}%` }}
                          transition={{ duration: 1, ease: "easeOut" }}
                          className="h-full bg-indigo-600 rounded-full"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </motion.div>
        )}

        {activeTab === 'achievements' && (
          <motion.div
            key="achievements"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Achievements habits={habits} />
          </motion.div>
        )}

        {activeTab === 'profile' && (
          <motion.div
            key="profile"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Profile />
          </motion.div>
        )}
      </AnimatePresence>

      <AddHabitModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAdd={addHabit} 
      />
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <HabitProvider>
          <AppContent />
        </HabitProvider>
      </AuthProvider>
    </ErrorBoundary>
  );
};

export default App;
