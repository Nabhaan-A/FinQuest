import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from 'recharts';
import { Expense } from '../types';
import { Icons } from '../constants';

interface DashboardProps {
  expenses: Expense[];
  piggyBankAmount: number;
  dailyTotal: number;
  savingsStreak: number;
}

const StatCard: React.FC<{ title: string; value: string; color: string; icon?: JSX.Element }> = ({ title, value, color, icon }) => (
    <div className="bg-card dark:bg-card-dark p-4 rounded-2xl shadow-md flex flex-col justify-center">
       <p className="text-sm font-medium text-text-muted dark:text-text-muted-dark">{title}</p>
       <p className={`text-2xl font-bold ${color}`}>{value}</p>
    </div>
);


const Dashboard: React.FC<DashboardProps> = ({ expenses, piggyBankAmount, dailyTotal, savingsStreak }) => {
    const chartData = expenses.reduce((acc, expense) => {
        const existing = acc.find(item => item.name === expense.category);
        if (existing) {
            existing.amount += expense.amount;
        } else {
            acc.push({ name: expense.category, amount: expense.amount });
        }
        return acc;
    }, [] as { name: string; amount: number }[]);

    const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);

    return (
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-text-main dark:text-text-main-dark">Dashboard</h2>
            
            <div className="grid grid-cols-2 gap-4">
                <StatCard title="Total Expenses" value={`₹${totalExpenses.toFixed(2)}`} color="text-danger" />
                <StatCard title="Today's Spend" value={`₹${dailyTotal.toFixed(2)}`} color="text-warning" />
                <div className="col-span-2">
                    <StatCard title="Piggy Bank" value={`₹${piggyBankAmount.toFixed(2)}`} color="text-secondary" />
                </div>
                
                {savingsStreak > 0 && (
                    <div className="col-span-2">
                         <div className="bg-card dark:bg-card-dark p-4 rounded-2xl shadow-md flex items-center space-x-4">
                            <div className="text-orange-500 text-4xl animate-pulse">
                                <Icons.Flame />
                            </div>
                            <div>
                                <p className="text-lg font-bold text-orange-500">{savingsStreak} Day Savings Streak!</p>
                                <p className="text-sm text-text-muted dark:text-text-muted-dark">Keep it going!</p>
                            </div>
                         </div>
                    </div>
                )}
            </div>

            <div className="bg-card dark:bg-card-dark p-4 sm:p-6 rounded-2xl shadow-md">
                <h3 className="text-xl font-semibold mb-4">Expense Breakdown</h3>
                <div style={{ width: '100%', height: 250 }}>
                    <ResponsiveContainer>
                        <BarChart data={chartData} margin={{ top: 5, right: 5, left: -25, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.2} />
                            <XAxis dataKey="name" tick={{ fill: '#757575', fontSize: 12 }} />
                            <YAxis tick={{ fill: '#757575', fontSize: 12 }} />
                            <Tooltip
                                cursor={{fill: 'rgba(46, 125, 50, 0.1)'}}
                                contentStyle={{
                                    background: '#1E1E1E',
                                    border: 'none',
                                    borderRadius: '0.75rem',
                                    fontSize: '0.875rem'
                                }}
                                labelStyle={{ color: '#E0E0E0' }}
                            />
                            <Bar dataKey="amount" fill="#2E7D32" name="Spent" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;