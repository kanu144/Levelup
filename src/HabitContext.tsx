import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  collection, 
  query, 
  where, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  serverTimestamp,
  getDocFromServer
} from 'firebase/firestore';
import { db, auth } from './firebase';
import { Habit } from './types';
import { useAuth } from './AuthContext';
import { handleFirestoreError } from './errorUtils';
import { calculateStreak, getTodayStr } from './utils';

interface HabitContextType {
  habits: Habit[];
  loading: boolean;
  addHabit: (name: string, frequency: 'daily' | 'weekly', color: string, emoji: string) => Promise<void>;
  toggleHabit: (habitId: string) => Promise<void>;
  deleteHabit: (habitId: string) => Promise<void>;
}

const HabitContext = createContext<HabitContextType | undefined>(undefined);

export const HabitProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      setHabits([]);
      setLoading(false);
      return;
    }

    console.log('Fetching habits for user:', user.uid);
    const q = query(collection(db, 'habits'), where('userId', '==', user.uid));
    
    const unsubscribe = onSnapshot(q, (snapshot) => {
      console.log('Habits snapshot received, count:', snapshot.size);
      const habitData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Habit[];
      setHabits(habitData);
      setLoading(false);
    }, (error) => {
      console.error('Habits snapshot error:', error);
      handleFirestoreError(error, 'get', 'habits');
    });

    return unsubscribe;
  }, [user]);

  const addHabit = async (name: string, frequency: 'daily' | 'weekly', color: string, emoji: string) => {
    if (!user) return;
    try {
      await addDoc(collection(db, 'habits'), {
        userId: user.uid,
        name,
        frequency,
        color,
        emoji,
        createdAt: new Date().toISOString(),
        completedDates: [],
        streak: 0
      });
    } catch (error) {
      handleFirestoreError(error, 'create', 'habits');
    }
  };

  const toggleHabit = async (habitId: string) => {
    const habit = habits.find(h => h.id === habitId);
    if (!habit) return;

    const today = getTodayStr();
    const isCompleted = habit.completedDates.includes(today);
    
    let newCompletedDates: string[];
    if (isCompleted) {
      newCompletedDates = habit.completedDates.filter(d => d !== today);
    } else {
      newCompletedDates = [...habit.completedDates, today];
    }

    const newStreak = calculateStreak(newCompletedDates);

    try {
      await updateDoc(doc(db, 'habits', habitId), {
        completedDates: newCompletedDates,
        streak: newStreak
      });
    } catch (error) {
      handleFirestoreError(error, 'update', `habits/${habitId}`);
    }
  };

  const deleteHabit = async (habitId: string) => {
    try {
      await deleteDoc(doc(db, 'habits', habitId));
    } catch (error) {
      handleFirestoreError(error, 'delete', `habits/${habitId}`);
    }
  };

  return (
    <HabitContext.Provider value={{ habits, loading, addHabit, toggleHabit, deleteHabit }}>
      {children}
    </HabitContext.Provider>
  );
};

export const useHabits = () => {
  const context = useContext(HabitContext);
  if (context === undefined) {
    throw new Error('useHabits must be used within a HabitProvider');
  }
  return context;
};
