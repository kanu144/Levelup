import { format, subDays, isSameDay, parseISO, differenceInDays } from 'date-fns';
import { Habit } from './types';

export const getTodayStr = () => format(new Date(), 'yyyy-MM-dd');

export const calculateStreak = (completedDates: string[]): number => {
  if (completedDates.length === 0) return 0;

  const sortedDates = [...completedDates]
    .map(d => parseISO(d))
    .sort((a, b) => b.getTime() - a.getTime());

  const today = new Date();
  const yesterday = subDays(today, 1);
  
  let currentStreak = 0;
  let checkDate = isSameDay(sortedDates[0], today) ? today : yesterday;

  if (!isSameDay(sortedDates[0], today) && !isSameDay(sortedDates[0], yesterday)) {
    return 0;
  }

  for (const date of sortedDates) {
    if (isSameDay(date, checkDate)) {
      currentStreak++;
      checkDate = subDays(checkDate, 1);
    } else if (date < checkDate) {
      break;
    }
  }

  return currentStreak;
};

export const getWeeklyStats = (habits: Habit[]) => {
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i);
    return format(date, 'yyyy-MM-dd');
  });

  return last7Days.map(dateStr => {
    const completedCount = habits.filter(h => h.completedDates.includes(dateStr)).length;
    return {
      date: dateStr,
      label: format(parseISO(dateStr), 'EEE'),
      count: completedCount,
    };
  });
};

export const getOverallCompletionRate = (habits: Habit[]) => {
  if (habits.length === 0) return 0;
  
  const totalPossible = habits.length * 30; // Last 30 days
  let totalCompleted = 0;
  
  const thirtyDaysAgo = subDays(new Date(), 30);
  
  habits.forEach(h => {
    const recentCompletions = h.completedDates.filter(d => parseISO(d) >= thirtyDaysAgo);
    totalCompleted += recentCompletions.length;
  });
  
  return Math.round((totalCompleted / totalPossible) * 100);
};
