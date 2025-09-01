import React from 'react';
import { View } from '../types';
import { Icons } from '../constants';

interface HomeProps {
    setCurrentView: (view: View) => void;
    userName: string;
    piggyBankAmount: number;
    dailyTotal: number;
}

const ActionCard: React.FC<{ title: string; description: string; icon: JSX.Element; onClick: () => void; color: string; }> = ({ title, description, icon, onClick, color }) => (
    <button
        onClick={onClick}
        className={`bg-card dark:bg-card-dark p-4 rounded-2xl shadow-md text-left transition-transform transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary dark:focus:ring-offset-background-dark w-full h-full active:scale-95`}
    >
        <div className="flex items-start space-x-3">
            <div className={`p-2 rounded-lg ${color}`}>
                {icon}
            </div>
            <div>
                <h3 className="text-md font-bold text-text-main dark:text-text-main-dark">{title}</h3>
                <p className="text-xs text-text-muted dark:text-text-muted-dark mt-1">{description}</p>
            </div>
        </div>
    </button>
);

const UserProfileIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
    </svg>
);

const Home: React.FC<HomeProps> = ({ setCurrentView, userName, piggyBankAmount, dailyTotal }) => {
    
    const actionCards = [
        {
            title: "View Dashboard",
            description: "See your stats and charts.",
            icon: <Icons.Dashboard />,
            onClick: () => setCurrentView(View.Dashboard),
            color: "bg-primary/10 text-primary"
        },
        {
            title: "View Challenges",
            description: "Take on quests for rewards.",
            icon: <Icons.Challenges />,
            onClick: () => setCurrentView(View.Challenges),
            color: "bg-primary/10 text-primary"
        },
        {
            title: "My Progress",
            description: "Check your level & achievements.",
            icon: <Icons.Gamification />,
            onClick: () => setCurrentView(View.Gamification),
            color: "bg-primary/10 text-primary"
        },
        {
            title: "AI Insights",
            description: "Get smart financial advice.",
            icon: <Icons.AIInsights />,
            onClick: () => setCurrentView(View.AIInsights),
            color: "bg-primary/10 text-primary"
        },
    ];

    return (
        <div className="space-y-6">
            <header className="flex justify-between items-center">
                 <div>
                    <h1 className="text-2xl font-bold text-primary dark:text-white">FinQuest</h1>
                    <p className="text-text-muted dark:text-text-muted-dark">Welcome back, {userName}!</p>
                 </div>
                 <div className="w-12 h-12 bg-card dark:bg-card-dark rounded-full flex items-center justify-center shadow-sm text-text-muted dark:text-text-muted-dark">
                    <UserProfileIcon />
                 </div>
            </header>

            <div className="p-6 bg-gradient-to-r from-primary to-accent rounded-2xl text-white shadow-lg overflow-hidden animate-fade-in-down">
                <p className="text-sm opacity-90">Treasure Chest</p>
                <p className="text-4xl font-extrabold tracking-tight">₹{piggyBankAmount.toFixed(2)}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="bg-card dark:bg-card-dark p-4 rounded-2xl shadow-md flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-text-muted dark:text-text-muted-dark">Today's Spend</p>
                        <p className="text-2xl font-bold text-danger">₹{dailyTotal.toFixed(2)}</p>
                    </div>
                </div>
                <button
                    onClick={() => setCurrentView(View.PiggyBank)}
                    className="bg-secondary text-white p-4 rounded-2xl shadow-md flex items-center justify-center space-x-2 font-bold transition-transform active:scale-95"
                >
                    <Icons.Growth />
                    <span>Add to Savings</span>
                </button>
            </div>

            <div>
                <h2 className="text-xl font-bold mb-3">Choose Your Path</h2>
                <div className="grid grid-cols-2 gap-4">
                    {actionCards.map((card, index) => (
                         <div
                            key={card.title}
                            className="animate-fade-in-up"
                            style={{ animationDelay: `${0.2 + index * 0.05}s` }}
                         >
                            <ActionCard {...card} />
                        </div>
                    ))}
                </div>
            </div>

        </div>
    );
};

export default Home;