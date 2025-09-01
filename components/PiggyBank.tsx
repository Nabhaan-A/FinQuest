import React, { useState } from 'react';

interface PiggyBankProps {
  amount: number;
  addToPiggyBank: (amount: number) => void;
}

const PiggyBank: React.FC<PiggyBankProps> = ({ amount, addToPiggyBank }) => {
  const [addAmount, setAddAmount] = useState<string>('');
  
  const handleAdd = () => {
    const numAmount = parseFloat(addAmount);
    if (!isNaN(numAmount) && numAmount > 0) {
      addToPiggyBank(numAmount);
      setAddAmount('');
    }
  };

  return (
    <div className="space-y-6 flex flex-col items-center text-center">
      <h2 className="text-3xl font-bold text-text-main dark:text-text-main-dark">Digital Piggy Bank</h2>
      
      <div className="relative w-64 h-64">
        <img src="https://image.flaticon.com/icons/svg/1006/1006451.svg" alt="Piggy Bank" className="w-full h-full" />
        <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl font-extrabold text-white drop-shadow-lg">₹{amount.toFixed(2)}</span>
        </div>
      </div>
      
      <p className="max-w-md text-text-muted dark:text-text-muted-dark">
        This is your personal savings pot. Add money here from your "checking account" (your unspent budget) to keep it safe and watch it grow!
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4 p-6 bg-card dark:bg-card-dark rounded-2xl shadow-md w-full max-w-sm">
        <input
          type="number"
          value={addAmount}
          onChange={(e) => setAddAmount(e.target.value)}
          placeholder="Amount to save"
          className="flex-grow w-full bg-gray-100 dark:bg-gray-800 border-transparent rounded-lg p-3 text-lg focus:ring-2 focus:ring-primary focus:border-transparent"
        />
        <button 
          onClick={handleAdd}
          className="w-full sm:w-auto bg-secondary text-white font-bold py-3 px-6 rounded-lg hover:bg-secondary/90 transition-colors whitespace-nowrap"
        >
          Add to Savings
        </button>
      </div>
    </div>
  );
};

export default PiggyBank;
