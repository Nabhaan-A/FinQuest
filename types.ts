
export interface Expense {
  id: number;
  date: string;
  description: string;
  amount: number;
  category: Category;
}

export type Category = 'Food' | 'Transport' | 'Entertainment' | 'Bills' | 'Health' | 'Shopping' | 'Other';

export interface Challenge {
  id: number;
  title: string;
  description: string;
  reward: number;
  xp: number;
  icon: JSX.Element;
}

export interface LeaderboardUser {
  id: number;
  name: string;
  avatar: string;
  savings: number;
  rank: number;
}

export interface InvestmentSuggestion {
  name: string;
  type: 'Stock' | 'Mutual Fund' | 'ETF';
  rationale: string;
}

export interface Achievement {
  id: number;
  title: string;
  description: string;
  icon: JSX.Element;
  xp: number;
}

export enum View {
  Home = 'Home',
  Dashboard = 'Dashboard',
  Expenses = 'Expenses',
  Challenges = 'Challenges',
  PiggyBank = 'PiggyBank',
  Leaderboard = 'Leaderboard',
  Gamification = 'Gamification',
  AIInsights = 'AI Insights',
}

export enum RiskProfile {
  Conservative = 'Conservative',
  Moderate = 'Moderate',
  Aggressive = 'Aggressive',
}
