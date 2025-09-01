import React from 'react';
import { Challenge } from '../types';
import { Icons } from '../constants';

interface ChallengesProps {
  challenges: Challenge[];
  completedChallenges: number[];
  onComplete: (challengeId: number) => void;
}

const Challenges: React.FC<ChallengesProps> = ({ challenges, completedChallenges, onComplete }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-text-main dark:text-text-main-dark">Saving Challenges</h2>
      <p className="text-text-muted dark:text-text-muted-dark">Complete challenges to earn rewards and boost your savings!</p>
      <div className="grid grid-cols-1 gap-6">
        {challenges.map(challenge => {
          const isCompleted = completedChallenges.includes(challenge.id);
          return (
            <div key={challenge.id} className={`p-6 rounded-2xl shadow-md transition-all ${isCompleted ? 'bg-secondary/20 border-2 border-secondary' : 'bg-card dark:bg-card-dark'}`}>
              <div className="flex items-center space-x-4">
                <div className={`p-3 rounded-full ${isCompleted ? 'bg-secondary' : 'bg-primary/20'}`}>
                  <span className={`${isCompleted ? 'text-white' : 'text-primary'}`}>{challenge.icon}</span>
                </div>
                <div>
                  <h3 className="text-lg font-bold">{challenge.title}</h3>
                  <p className="text-sm text-text-muted dark:text-text-muted-dark">Reward: ₹{challenge.reward} | {challenge.xp} XP</p>
                </div>
              </div>
              <p className="mt-4 text-sm">{challenge.description}</p>
              <div className="mt-6">
                {isCompleted ? (
                  <div className="flex items-center justify-center text-secondary font-bold p-2 rounded-lg bg-secondary/10">
                    <Icons.Trophy />
                    <span className="ml-2">Challenge Complete!</span>
                  </div>
                ) : (
                  <button
                    onClick={() => onComplete(challenge.id)}
                    className="w-full bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary/90 transition-colors"
                  >
                    Mark as Complete
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Challenges;
