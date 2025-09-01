
import React, { useState, useMemo, useEffect } from 'react';
import { Expense, Challenge, View, Category, Achievement } from './types';
import { MOCK_LEADERBOARD, MOCK_CHALLENGES, EXPENSE_CATEGORIES, XP_CONSTANTS, LEVELS, MOCK_ACHIEVEMENTS } from './constants';
import Home from './components/Home';
import Dashboard from './components/Dashboard';
import Expenses from './components/Expenses';
import Challenges from './components/Challenges';
import PiggyBank from './components/PiggyBank';
import Leaderboard from './components/Leaderboard';
import Gamification from './components/Gamification';
import AIInsights from './components/AIInsights';
import BottomNav from './components/BottomNav';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.Home);
  const [expenses, setExpenses] = useState<Expense[]>([
    { id: 1, date: new Date().toISOString().split('T')[0], category: 'Food', description: 'Groceries', amount: 75.50 },
    { id: 2, date: new Date().toISOString().split('T')[0], category: 'Transport', description: 'Gas', amount: 40.00 },
    { id: 3, date: new Date('2024-07-21').toISOString().split('T')[0], category: 'Entertainment', description: 'Movie tickets', amount: 30.00 },
    { id: 4, date: new Date('2024-07-21').toISOString().split('T')[0], category: 'Bills', description: 'Internet', amount: 60.00 },
  ]);
  const [piggyBank, setPiggyBank] = useState<number>(125.00);
  const [completedChallenges, setCompletedChallenges] = useState<number[]>([1]);
  
  // Gamification State
  const [xp, setXp] = useState<number>(75);
  const [level, setLevel] = useState<number>(1);
  const [unlockedAchievements, setUnlockedAchievements] = useState<number[]>([1]);
  const [savingsStreak, setSavingsStreak] = useState<number>(3); // Start with a sample streak
  const [lastDepositDate, setLastDepositDate] = useState<string | null>(new Date(new Date().setDate(new Date().getDate() - 1)).toISOString().split('T')[0]); // Mock last deposit yesterday


  const addXp = (amount: number) => {
    setXp(prevXp => prevXp + amount);
  };
  
  // Check for level ups
  useEffect(() => {
    const nextLevel = level + 1;
    if (LEVELS[nextLevel] && xp >= LEVELS[nextLevel].xp) {
      setLevel(nextLevel);
    }
  }, [xp, level]);
  
  // Check for achievements
  useEffect(() => {
    const newAchievements: number[] = [];
    if (!unlockedAchievements.includes(1) && expenses.length > 0) newAchievements.push(1);
    if (!unlockedAchievements.includes(2) && expenses.length >= 10) newAchievements.push(2);
    if (!unlockedAchievements.includes(3) && completedChallenges.length > 0) newAchievements.push(3);
    if (!unlockedAchievements.includes(4) && piggyBank >= 50) newAchievements.push(4);
    if (!unlockedAchievements.includes(5) && level >= 2) newAchievements.push(5);
    if (!unlockedAchievements.includes(6) && level >= 5) newAchievements.push(6);
    
    if (newAchievements.length > 0) {
      setUnlockedAchievements(prev => [...new Set([...prev, ...newAchievements])]);
      const achievementXp = newAchievements.reduce((total, id) => {
        const ach = MOCK_ACHIEVEMENTS.find(a => a.id === id);
        return total + (ach ? ach.xp : 0);
      }, 0);
      addXp(achievementXp);
    }
  }, [expenses.length, completedChallenges.length, piggyBank, level, unlockedAchievements]);

  const addExpense = (expense: Omit<Expense, 'id'>) => {
    setExpenses(prev => [...prev, { ...expense, id: Date.now() }]);
    addXp(XP_CONSTANTS.PER_EXPENSE);
  };

  const addToPiggyBank = (amount: number) => {
    setPiggyBank(prev => prev + amount);
    addXp(Math.floor(amount * XP_CONSTANTS.PER_DOLLAR_SAVED));

    const today = new Date().toISOString().split('T')[0];
    if (lastDepositDate !== today) {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split('T')[0];
        
        if (lastDepositDate === yesterdayStr) {
            // Continue the streak
            const newStreak = savingsStreak + 1;
            setSavingsStreak(newStreak);
            // Award bonus XP for maintaining the streak
            addXp(XP_CONSTANTS.STREAK_BONUS * newStreak);
        } else {
            // Reset the streak
            setSavingsStreak(1);
        }
        setLastDepositDate(today);
    }
  };

  const completeChallenge = (challengeId: number) => {
    if (!completedChallenges.includes(challengeId)) {
      setCompletedChallenges(prev => [...prev, challengeId]);
      const challenge = MOCK_CHALLENGES.find(c => c.id === challengeId);
      if (challenge) {
        addToPiggyBank(challenge.reward);
        addXp(challenge.xp);
      }
    }
  };

  const totalExpenses = useMemo(() => {
    return expenses.reduce((acc, expense) => acc + expense.amount, 0);
  }, [expenses]);
  
  const dailyExpenses = useMemo(() => {
    const today = new Date().toISOString().split('T')[0];
    return expenses.filter(e => e.date === today);
  }, [expenses]);

  const renderView = () => {
    switch (currentView) {
      case View.Home:
        return <Home setCurrentView={setCurrentView} piggyBankAmount={piggyBank} dailyTotal={dailyExpenses.reduce((acc, e) => acc + e.amount, 0)} userName="Adventurer"/>;
      case View.Dashboard:
        return <Dashboard expenses={expenses} piggyBankAmount={piggyBank} dailyTotal={dailyExpenses.reduce((acc, e) => acc + e.amount, 0)} savingsStreak={savingsStreak} />;
      case View.Expenses:
        return <Expenses expenses={dailyExpenses} addExpense={addExpense} categories={EXPENSE_CATEGORIES} />;
      case View.Challenges:
        return <Challenges challenges={MOCK_CHALLENGES} completedChallenges={completedChallenges} onComplete={completeChallenge} />;
      case View.PiggyBank:
        return <PiggyBank amount={piggyBank} addToPiggyBank={addToPiggyBank} />;
      case View.Leaderboard:
        return <Leaderboard users={MOCK_LEADERBOARD} />;
      case View.Gamification:
        return <Gamification xp={xp} level={level} unlockedAchievements={unlockedAchievements} />;
      case View.AIInsights:
        return <AIInsights expenses={expenses} savings={piggyBank} />;
      default:
        return <Home setCurrentView={setCurrentView} piggyBankAmount={piggyBank} dailyTotal={dailyExpenses.reduce((acc, e) => acc + e.amount, 0)} userName="Adventurer"/>;
    }
  };

  return (
    <div className="min-h-full font-sans text-text-main dark:text-text-main-dark transition-colors duration-300 flex flex-col">
        <main className="flex-1 p-4 sm:p-6 bg-background dark:bg-background-dark pb-24">
          {renderView()}
        </main>
        <BottomNav currentView={currentView} setCurrentView={setCurrentView} />
    </div>
  );
};

export default App;