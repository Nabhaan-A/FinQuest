import React from 'react';
import { View } from '../types';
import { Icons } from '../constants';

interface BottomNavProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const NavItem: React.FC<{
  view: View;
  currentView: View;
  onClick: (view: View) => void;
  icon: JSX.Element;
  label: string;
}> = ({ view, currentView, onClick, icon, label }) => (
  <button
    onClick={() => onClick(view)}
    className="flex flex-col items-center justify-center w-full h-full text-xs transition-colors duration-200"
    aria-label={label}
  >
    <div className={`p-1 rounded-full ${currentView === view ? 'text-primary' : 'text-text-muted dark:text-text-muted-dark'}`}>
        {icon}
    </div>
    <span className={`${currentView === view ? 'text-primary' : 'text-text-muted dark:text-text-muted-dark'}`}>{label}</span>
  </button>
);

const BottomNav: React.FC<BottomNavProps> = ({ currentView, setCurrentView }) => {
  const navItems = [
    { view: View.Home, icon: <Icons.Home />, label: 'Home' },
    { view: View.Dashboard, icon: <Icons.Dashboard />, label: 'Stats' },
    { view: View.Challenges, icon: <Icons.Challenges />, label: 'Quests' },
    { view: View.Gamification, icon: <Icons.Gamification />, label: 'Profile' },
  ];

  return (
    <footer className="fixed bottom-0 left-0 right-0 h-20 bg-card dark:bg-card-dark border-t border-gray-200 dark:border-gray-700 shadow-lg">
      <div className="flex justify-around items-center h-full max-w-lg mx-auto px-2">
        <NavItem {...navItems[0]} currentView={currentView} onClick={setCurrentView} />
        <NavItem {...navItems[1]} currentView={currentView} onClick={setCurrentView} />

        {/* Central Add Expense Button */}
        <div className="w-16 h-16 -mt-8">
            <button
                onClick={() => setCurrentView(View.Expenses)}
                className="w-full h-full bg-primary rounded-full flex items-center justify-center text-white shadow-lg transform active:scale-90 transition-transform"
                aria-label="Add Expense"
            >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
            </button>
        </div>

        <NavItem {...navItems[2]} currentView={currentView} onClick={setCurrentView} />
        <NavItem {...navItems[3]} currentView={currentView} onClick={setCurrentView} />
      </div>
    </footer>
  );
};

export default BottomNav;
