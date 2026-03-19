import React from 'react';
import { User, Mail, Calendar, LogOut, Settings, Shield, Bell } from 'lucide-react';
import { useAuth } from '../AuthContext';
import { auth } from '../firebase';
import { motion } from 'motion/react';

export const Profile: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  const menuItems = [
    { icon: <Settings size={20} />, label: 'Settings', color: 'text-slate-600' },
    { icon: <Bell size={20} />, label: 'Notifications', color: 'text-slate-600' },
    { icon: <Shield size={20} />, label: 'Privacy & Security', color: 'text-slate-600' },
  ];

  return (
    <div className="space-y-8 pt-4">
      <section className="text-center">
        <div className="w-24 h-24 bg-indigo-100 rounded-[40px] flex items-center justify-center mx-auto mb-4 border-4 border-white shadow-xl">
          <User size={48} className="text-indigo-600" />
        </div>
        <h2 className="text-2xl font-black text-slate-900 tracking-tight">{user.displayName || 'Habit Master'}</h2>
        <p className="text-slate-500 font-medium text-sm">{user.email}</p>
      </section>

      <section className="bg-white rounded-[32px] p-2 shadow-sm border border-slate-100">
        <div className="p-4 space-y-1">
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50">
            <Mail size={20} className="text-slate-400" />
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Email</p>
              <p className="text-sm font-bold text-slate-700">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50">
            <Calendar size={20} className="text-slate-400" />
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Joined</p>
              <p className="text-sm font-bold text-slate-700">March 2026</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-[32px] p-2 shadow-sm border border-slate-100">
        <div className="p-2 space-y-1">
          {menuItems.map((item, index) => (
            <button 
              key={index}
              className="w-full flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <div className={`${item.color} group-hover:scale-110 transition-transform`}>
                  {item.icon}
                </div>
                <span className="text-sm font-bold text-slate-700">{item.label}</span>
              </div>
              <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:text-indigo-600 group-hover:bg-indigo-50 transition-all">
                <Settings size={14} />
              </div>
            </button>
          ))}
        </div>
      </section>

      <button
        onClick={() => auth.signOut()}
        className="w-full py-5 bg-red-50 text-red-600 rounded-[32px] font-black text-sm flex items-center justify-center gap-3 hover:bg-red-100 transition-all"
      >
        <LogOut size={20} />
        Sign Out
      </button>

      <div className="text-center pb-8">
        <p className="text-[10px] font-bold text-slate-300 uppercase tracking-widest">LevelUp v1.0.0</p>
      </div>
    </div>
  );
};
