import React from 'react';
import { Home, BarChart2, Plus, LogOut, Trophy, User } from 'lucide-react';
import { motion } from 'motion/react';
import { auth } from '../firebase';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: 'home' | 'stats' | 'achievements' | 'profile';
  setActiveTab: (tab: 'home' | 'stats' | 'achievements' | 'profile') => void;
  onAddClick: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, onAddClick }) => {
  return (
    <div className="flex flex-col h-screen bg-slate-50 text-slate-900 font-sans max-w-[430px] mx-auto relative overflow-hidden shadow-2xl">
      {/* Header */}
      <header className="px-6 pt-8 pb-4 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-10">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">LevelUp</h1>
          <p className="text-xs text-slate-500 font-medium">Track your progress</p>
        </div>
        <button 
          onClick={() => auth.signOut()}
          className="p-2 rounded-full hover:bg-slate-100 transition-colors text-slate-400"
        >
          <LogOut size={20} />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-24 px-6">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
        >
          {children}
        </motion.div>
      </main>

      {/* FAB */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onAddClick}
        className="absolute bottom-24 right-6 w-14 h-14 bg-indigo-600 text-white rounded-full shadow-lg shadow-indigo-200 flex items-center justify-center z-20"
      >
        <Plus size={28} />
      </motion.button>

      {/* Bottom Navigation */}
      <nav className="h-20 bg-white border-t border-slate-100 flex items-center justify-around px-2 sticky bottom-0 z-10">
        <button
          onClick={() => setActiveTab('home')}
          className={`flex flex-col items-center gap-1 transition-colors flex-1 ${activeTab === 'home' ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <Home size={22} />
          <span className="text-[9px] font-bold uppercase tracking-widest">Home</span>
        </button>
        <button
          onClick={() => setActiveTab('stats')}
          className={`flex flex-col items-center gap-1 transition-colors flex-1 ${activeTab === 'stats' ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <BarChart2 size={22} />
          <span className="text-[9px] font-bold uppercase tracking-widest">Stats</span>
        </button>
        <button
          onClick={() => setActiveTab('achievements')}
          className={`flex flex-col items-center gap-1 transition-colors flex-1 ${activeTab === 'achievements' ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <Trophy size={22} />
          <span className="text-[9px] font-bold uppercase tracking-widest">Awards</span>
        </button>
        <button
          onClick={() => setActiveTab('profile')}
          className={`flex flex-col items-center gap-1 transition-colors flex-1 ${activeTab === 'profile' ? 'text-indigo-600' : 'text-slate-400'}`}
        >
          <User size={22} />
          <span className="text-[9px] font-bold uppercase tracking-widest">Profile</span>
        </button>
      </nav>
    </div>
  );
};
