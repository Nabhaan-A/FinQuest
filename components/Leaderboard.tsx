
import React from 'react';
import { LeaderboardUser } from '../types';
import { Icons } from '../constants';

interface LeaderboardProps {
  users: LeaderboardUser[];
}

const Leaderboard: React.FC<LeaderboardProps> = ({ users }) => {
  const getRankColor = (rank: number) => {
    if (rank === 1) return 'text-yellow-400';
    if (rank === 2) return 'text-gray-400';
    if (rank === 3) return 'text-yellow-600';
    return 'text-text-muted dark:text-text-muted-dark';
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-text-main dark:text-text-main-dark">Leaderboard</h2>
      <div className="bg-card dark:bg-card-dark p-6 rounded-2xl shadow-md">
        <ul className="space-y-4">
          {users.map((user) => (
            <li key={user.id} className="flex items-center justify-between p-4 bg-background dark:bg-background-dark rounded-lg">
              <div className="flex items-center space-x-4">
                <span className={`text-2xl font-bold w-8 text-center ${getRankColor(user.rank)}`}>
                  {user.rank}
                </span>
                <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <p className="font-semibold text-lg">{user.name}</p>
                </div>
              </div>
              <div className="text-right">
                 <p className="font-bold text-lg text-secondary">${user.savings.toFixed(2)}</p>
                 <p className="text-sm text-text-muted dark:text-text-muted-dark">Saved</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Leaderboard;
