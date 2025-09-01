
import { GoogleGenAI, Type } from "@google/genai";
import { Expense, InvestmentSuggestion, RiskProfile } from '../types';

if (!process.env.API_KEY) {
    console.warn("API_KEY environment variable not set. Using a mock API key. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "mock-api-key" });

/**
 * Analyzes a list of expenses to detect any anomalies or unusual spending patterns.
 * @param expenses - An array of user's expenses.
 * @returns A string containing the AI's analysis.
 */
export const detectAnomalies = async (expenses: Expense[]): Promise<string> => {
    if (!process.env.API_KEY) {
        return new Promise(resolve => setTimeout(() => resolve("This is a mock response. The AI found that your spending on 'Entertainment' was slightly higher this month. Consider reviewing these costs."), 1000));
    }

    const prompt = `
    Analyze the following list of recent expenses and identify any potential anomalies or noteworthy spending patterns.
    Look for unusually high spending in a category, frequent small purchases that add up, or deviations from typical patterns.
    Provide a brief, helpful summary of your findings.

    Expenses:
    ${JSON.stringify(expenses, null, 2)}
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                temperature: 0.3,
            }
        });
        return response.text;
    } catch (error) {
        console.error("Error calling Gemini API for anomaly detection:", error);
        throw new Error("Failed to communicate with the AI service for anomaly detection.");
    }
};

/**
 * Provides investment suggestions based on user's financial summary and risk profile.
 * @param summary - A brief summary of the user's financial situation (e.g., savings).
 * @param riskProfile - The user's selected risk tolerance.
 * @returns An array of InvestmentSuggestion objects.
 */
export const getInvestmentSuggestions = async (summary: string, riskProfile: RiskProfile): Promise<InvestmentSuggestion[]> => {
     if (!process.env.API_KEY) {
        return new Promise(resolve => setTimeout(() => resolve([
            { name: "S&P 500 ETF (Mock)", type: "ETF", rationale: "A mock suggestion for broad market exposure, suitable for moderate risk profiles." },
            { name: "Tech Giant Inc. (Mock)", type: "Stock", rationale: "A mock high-growth tech stock suggestion, suitable for aggressive profiles." }
        ]), 1000));
    }

    const prompt = `
    Based on the following financial summary and a '${riskProfile}' risk profile, suggest 2-3 specific stocks, mutual funds, or ETFs.
    For each suggestion, provide a brief rationale explaining why it's a suitable choice.

    Financial Summary: ${summary}
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            name: {
                                type: Type.STRING,
                                description: "The name of the stock, mutual fund, or ETF."
                            },
                            type: {
                                type: Type.STRING,
                                description: "The type of investment (e.g., Stock, Mutual Fund, ETF)."
                            },
                            rationale: {
                                type: Type.STRING,
                                description: "A brief explanation of why this is a good suggestion for the user's profile."
                            }
                        },
                        required: ["name", "type", "rationale"]
                    }
                }
            }
        });

        const jsonStr = response.text.trim();
        const suggestions: InvestmentSuggestion[] = JSON.parse(jsonStr);
        return suggestions;

    } catch (error) {
        console.error("Error calling Gemini API for investment suggestions:", error);
        throw new Error("Failed to communicate with the AI service for investment suggestions.");
    }
};
