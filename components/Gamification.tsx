import React from 'react';
import { Achievement } from '../types';
import { MOCK_ACHIEVEMENTS, LEVELS } from '../constants';

interface GamificationProps {
  xp: number;
  level: number;
  unlockedAchievements: number[];
}

const Gamification: React.FC<GamificationProps> = ({ xp, level, unlockedAchievements }) => {
  const currentLevelInfo = LEVELS[level];
  const nextLevel = level + 1;
  const nextLevelInfo = LEVELS[nextLevel];

  const xpForCurrentLevel = currentLevelInfo.xp;
  const xpForNextLevel = nextLevelInfo ? nextLevelInfo.xp : xp;
  
  const levelProgress = nextLevelInfo 
    ? ((xp - xpForCurrentLevel) / (xpForNextLevel - xpForCurrentLevel)) * 100
    : 100;

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-text-main dark:text-text-main-dark">Your Progress</h2>

      {/* Level and XP Bar */}
      <div className="bg-card dark:bg-card-dark p-6 rounded-2xl shadow-md">
        <div className="flex justify-between items-baseline mb-2">
            <h3 className="text-xl font-semibold">Level {level}: {currentLevelInfo.title}</h3>
            <span className="text-sm font-medium text-text-muted dark:text-text-muted-dark">{xp} / {nextLevelInfo ? xpForNextLevel : xp} XP</span>
        </div>
        <div className="w-full bg-background dark:bg-background-dark rounded-full h-4 overflow-hidden">
          <div 
            className="bg-gradient-to-r from-primary to-secondary h-4 rounded-full transition-all duration-500" 
            style={{ width: `${levelProgress}%` }}
            role="progressbar"
            aria-valuenow={levelProgress}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={`Level ${level} progress`}
          ></div>
        </div>
        {nextLevelInfo && <p className="text-right text-xs mt-1 text-text-muted dark:text-text-muted-dark">{xpForNextLevel - xp} XP to next level</p>}
      </div>

      {/* Achievements */}
      <div>
        <h3 className="text-2xl font-bold mb-4">Achievements</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {MOCK_ACHIEVEMENTS.map(ach => {
            const isUnlocked = unlockedAchievements.includes(ach.id);
            return (
              <div 
                key={ach.id} 
                className={`p-4 rounded-2xl shadow-md transition-all duration-300 ${isUnlocked ? 'bg-card dark:bg-card-dark' : 'bg-gray-100 dark:bg-gray-800 opacity-60'}`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${isUnlocked ? 'bg-accent/20 text-accent' : 'bg-gray-300 dark:bg-gray-700 text-gray-500'}`}>
                    {React.cloneElement(ach.icon, { className: 'h-5 w-5' })}
                  </div>
                  <div>
                    <h4 className={`font-bold text-sm ${isUnlocked ? 'text-text-main dark:text-text-main-dark' : 'text-text-muted dark:text-text-muted-dark'}`}>{ach.title}</h4>
                    <p className={`text-xs ${isUnlocked ? 'text-accent font-semibold' : 'text-text-muted dark:text-text-muted-dark'}`}>{ach.xp} XP</p>
                  </div>
                </div>
                <p className={`text-xs mt-2 ${isUnlocked ? 'text-text-muted dark:text-text-muted-dark' : 'text-gray-500'}`}>{ach.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Gamification;