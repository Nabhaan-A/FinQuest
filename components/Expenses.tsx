import React, { useState } from 'react';
import { Expense, Category } from '../types';

interface ExpensesProps {
  expenses: Expense[];
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  categories: Category[];
}

const Expenses: React.FC<ExpensesProps> = ({ expenses, addExpense, categories }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Category>('Food');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (description && amount) {
      addExpense({
        date: new Date().toISOString().split('T')[0],
        description,
        amount: parseFloat(amount),
        category,
      });
      setDescription('');
      setAmount('');
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-text-main dark:text-text-main-dark">Daily Expenses</h2>
      
      <div className="bg-card dark:bg-card-dark p-6 rounded-2xl shadow-md">
        <h3 className="text-xl font-semibold mb-4">Add New Expense</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="description" className="block text-sm font-medium text-text-muted dark:text-text-muted-dark">Description</label>
            <input
              type="text"
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 block w-full bg-gray-100 dark:bg-gray-800 border-transparent rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="e.g., Coffee"
              required
            />
          </div>
          <div>
            <label htmlFor="amount" className="block text-sm font-medium text-text-muted dark:text-text-muted-dark">Amount</label>
            <input
              type="number"
              id="amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="mt-1 block w-full bg-gray-100 dark:bg-gray-800 border-transparent rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-transparent"
              placeholder="e.g., 4.50"
              required
            />
          </div>
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-text-muted dark:text-text-muted-dark">Category</label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="mt-1 block w-full bg-gray-100 dark:bg-gray-800 border-transparent rounded-lg p-3 focus:ring-2 focus:ring-primary focus:border-transparent"
            >
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
          <div>
            <button type="submit" className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary/90 transition-colors mt-2">
              Add Expense
            </button>
          </div>
        </form>
      </div>

      <div className="bg-card dark:bg-card-dark p-6 rounded-2xl shadow-md">
        <h3 className="text-xl font-semibold mb-4">Today's Transactions</h3>
        <ul className="space-y-3">
          {expenses.length > 0 ? expenses.map(expense => (
            <li key={expense.id} className="flex justify-between items-center p-3 bg-background dark:bg-background-dark rounded-lg">
              <div>
                <p className="font-semibold">{expense.description}</p>
                <p className="text-sm text-text-muted dark:text-text-muted-dark">{expense.category}</p>
              </div>
              <p className="font-bold text-danger">₹{expense.amount.toFixed(2)}</p>
            </li>
          )) : (
             <p className="text-text-muted dark:text-text-muted-dark text-center py-4">No expenses logged for today yet.</p>
          )}
        </ul>
      </div>
    </div>
  );
};

export default Expenses;