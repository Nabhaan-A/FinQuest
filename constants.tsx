
import React from 'react';
import { Challenge, LeaderboardUser, Category, Achievement } from './types';

// SVG Icons (Heroicons)
export const Icons = {
  Home: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>,
  Dashboard: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M3 14h18m-9-4v8m-7 0h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>,
  Expenses: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
  Challenges: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" /></svg>,
  PiggyBank: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" /></svg>,
  Leaderboard: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
  Gamification: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" /></svg>,
  AIInsights: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>,
  Trophy: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 11l3-3m0 0l3 3m-3-3v8m0-13a9 9 0 110 18 9 9 0 010-18z" /></svg>,
  Target: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21a9 9 0 100-18 9 9 0 000 18z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 10h6" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 7v6" /></svg>,
  Growth: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
  Feather: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 1v22m-8-8l8 8 8-8" /></svg>,
  Coin: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v.01" /></svg>,
  Flame: () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.657 7.343A8 8 0 0117.657 18.657z" /><path strokeLinecap="round" strokeLinejoin="round" d="M9.343 17.657a8 8 0 010-11.314L6.343 9.343l-.707.707a8 8 0 0011.314 0l-2.121-2.121" /></svg>
};

export const MOCK_CHALLENGES: Challenge[] = [
  { id: 1, title: 'No-Spend Week', description: 'Avoid all non-essential spending for 7 days.', reward: 50, xp: 100, icon: <Icons.Target /> },
  { id: 2, title: 'Pantry Challenge', description: 'Make all your meals from food you already have at home for 3 days.', reward: 25, xp: 50, icon: <Icons.Trophy /> },
  { id: 3, title: 'Save $100', description: 'Find ways to cut costs and add $100 to your savings.', reward: 10, xp: 75, icon: <Icons.Growth /> },
];

export const MOCK_LEADERBOARD: LeaderboardUser[] = [
  { id: 1, name: 'Alex', avatar: 'https://picsum.photos/seed/alex/100/100', savings: 1250.75, rank: 1 },
  { id: 2, name: 'Bella', avatar: 'https://picsum.photos/seed/bella/100/100', savings: 1105.20, rank: 2 },
  { id: 3, name: 'Charlie', avatar: 'https://picsum.photos/seed/charlie/100/100', savings: 980.00, rank: 3 },
  { id: 4, name: 'Dana', avatar: 'https://picsum.photos/seed/dana/100/100', savings: 850.50, rank: 4 },
  { id: 5, name: 'Eli', avatar: 'https://picsum.photos/seed/eli/100/100', savings: 720.90, rank: 5 },
];

export const EXPENSE_CATEGORIES: Category[] = ['Food', 'Transport', 'Entertainment', 'Bills', 'Health', 'Shopping', 'Other'];

export const MOCK_ACHIEVEMENTS: Achievement[] = [
  { id: 1, title: "Quest Starter", description: "Log your first expense.", icon: <Icons.Feather />, xp: 10 },
  { id: 2, title: "Accountant's Apprentice", description: "Log 10 total expenses.", icon: <Icons.Expenses />, xp: 25 },
  { id: 3, title: "Challenge Conqueror", description: "Complete your first savings challenge.", icon: <Icons.Challenges />, xp: 50 },
  { id: 4, title: "Piggy Popper", description: "Save your first $50 in the Piggy Bank.", icon: <Icons.PiggyBank />, xp: 50 },
  { id: 5, title: "Coin Collector", description: "Reach Level 2.", icon: <Icons.Coin />, xp: 100 },
  { id: 6, title: "Wealth Wizard", description: "Reach Level 5.", icon: <Icons.Trophy />, xp: 250 },
];

export const XP_CONSTANTS = {
  PER_EXPENSE: 5,
  PER_DOLLAR_SAVED: 1,
  STREAK_BONUS: 10, // Bonus XP per day of streak
};

export const LEVELS: { [key: number]: { xp: number, title: string } } = {
  1: { xp: 0, title: 'Novice Numismatist' },
  2: { xp: 100, title: 'Coin Collector' },
  3: { xp: 250, title: 'Savings Squire' },
  4: { xp: 500, title: 'Budget Baron' },
  5: { xp: 1000, title: 'Wealth Wizard' },
};
