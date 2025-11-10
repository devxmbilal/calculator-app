import React, { createContext, useContext, useState, ReactNode } from 'react';

interface Calculation {
  expression: string;
  result: string;
}

interface CalculatorContextType {
  history: Calculation[];
  setHistory: React.Dispatch<React.SetStateAction<Calculation[]>>;
  addToHistory: (expression: string, result: string) => void;
  clearHistory: () => void;
}

const CalculatorContext = createContext<CalculatorContextType | undefined>(undefined);

export function CalculatorProvider({ children }: { children: ReactNode }) {
  const [history, setHistory] = useState<Calculation[]>([]);

  const addToHistory = (expression: string, result: string) => {
    setHistory(prev => [{ expression, result }, ...prev].slice(0, 10));
  };

  const clearHistory = () => {
    setHistory([]);
  };

  return (
    <CalculatorContext.Provider value={{ history, setHistory, addToHistory, clearHistory }}>
      {children}
    </CalculatorContext.Provider>
  );
}

export function useCalculator() {
  const context = useContext(CalculatorContext);
  if (context === undefined) {
    throw new Error('useCalculator must be used within a CalculatorProvider');
  }
  return context;
}

