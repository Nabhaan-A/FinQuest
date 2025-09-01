import React, { useState } from 'react';
import { Expense, InvestmentSuggestion, RiskProfile } from '../types';
import { detectAnomalies, getInvestmentSuggestions } from '../services/geminiService';

interface AIInsightsProps {
  expenses: Expense[];
  savings: number;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex justify-center items-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>
);

const AIInsights: React.FC<AIInsightsProps> = ({ expenses, savings }) => {
  const [anomalyResult, setAnomalyResult] = useState<string>('');
  const [isDetecting, setIsDetecting] = useState<boolean>(false);
  const [investmentSuggestions, setInvestmentSuggestions] = useState<InvestmentSuggestion[]>([]);
  const [isSuggesting, setIsSuggesting] = useState<boolean>(false);
  const [riskProfile, setRiskProfile] = useState<RiskProfile>(RiskProfile.Moderate);
  const [error, setError] = useState<string | null>(null);

  const handleDetectAnomalies = async () => {
    setIsDetecting(true);
    setAnomalyResult('');
    setError(null);
    try {
      const result = await detectAnomalies(expenses);
      setAnomalyResult(result);
    } catch (e) {
      setError('Failed to get anomaly detection insights. Please try again.');
      console.error(e);
    } finally {
      setIsDetecting(false);
    }
  };
  
  const handleGetSuggestions = async () => {
    setIsSuggesting(true);
    setInvestmentSuggestions([]);
    setError(null);
    const summary = `Current savings: ₹${savings.toFixed(2)}. Recent spending habits are reflected in the provided expense list.`;
    try {
      const result = await getInvestmentSuggestions(summary, riskProfile);
      setInvestmentSuggestions(result);
    } catch(e) {
      setError('Failed to get investment suggestions. Please try again.');
      console.error(e);
    } finally {
      setIsSuggesting(false);
    }
  };

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold text-text-main dark:text-text-main-dark">AI Financial Advisor</h2>
      {error && <p className="text-danger bg-danger/10 p-3 rounded-lg">{error}</p>}
      
      {/* Anomaly Detection */}
      <div className="bg-card dark:bg-card-dark p-6 rounded-2xl shadow-md">
        <h3 className="text-xl font-semibold mb-2">Spending Anomaly Detection</h3>
        <p className="text-text-muted dark:text-text-muted-dark mb-4">Let our AI analyze your recent spending for any unusual patterns.</p>
        <button onClick={handleDetectAnomalies} disabled={isDetecting} className="bg-accent text-white font-bold py-2 px-4 rounded-lg hover:bg-accent/90 transition-colors disabled:bg-gray-400">
          {isDetecting ? 'Analyzing...' : 'Analyze My Spending'}
        </button>
        {isDetecting && <div className="mt-4"><LoadingSpinner /></div>}
        {anomalyResult && (
          <div className="mt-4 p-4 bg-background dark:bg-background-dark rounded-lg">
            <h4 className="font-bold mb-2">Analysis Result:</h4>
            <p className="text-sm whitespace-pre-wrap">{anomalyResult}</p>
          </div>
        )}
      </div>

      {/* Investment Suggestions */}
      <div className="bg-card dark:bg-card-dark p-6 rounded-2xl shadow-md">
        <h3 className="text-xl font-semibold mb-2">Investment Suggestions</h3>
        <p className="text-text-muted dark:text-text-muted-dark mb-4">Get personalized stock or mutual fund suggestions based on your savings and risk profile.</p>
        <div className="flex items-end gap-4">
          <div>
              <label htmlFor="riskProfile" className="block text-sm font-medium text-text-muted dark:text-text-muted-dark">Risk Profile</label>
              <select 
                id="riskProfile"
                value={riskProfile} 
                onChange={e => setRiskProfile(e.target.value as RiskProfile)}
                className="mt-1 block w-full bg-gray-100 dark:bg-gray-800 border-transparent rounded-lg p-2 focus:ring-2 focus:ring-accent focus:border-transparent"
              >
                  {Object.values(RiskProfile).map(p => <option key={p} value={p}>{p}</option>)}
              </select>
          </div>
          <button onClick={handleGetSuggestions} disabled={isSuggesting} className="bg-accent text-white font-bold py-2 px-4 rounded-lg hover:bg-accent/90 transition-colors disabled:bg-gray-400">
             {isSuggesting ? 'Thinking...' : 'Get Suggestions'}
          </button>
        </div>
        {isSuggesting && <div className="mt-4"><LoadingSpinner /></div>}
        {investmentSuggestions.length > 0 && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {investmentSuggestions.map((s, i) => (
              <div key={i} className="p-4 bg-background dark:bg-background-dark rounded-lg">
                <h4 className="font-bold text-lg text-accent">{s.name}</h4>
                <p className="text-sm font-semibold text-text-muted dark:text-text-muted-dark mb-1">{s.type}</p>
                <p className="text-sm">{s.rationale}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AIInsights;