import React from 'react';
import { Moon, Sun } from 'lucide-react';

interface ThemeToggleProps {
  isDark: boolean;
  toggleTheme: () => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ isDark, toggleTheme }) => {
  return (
    <button 
      onClick={toggleTheme}
      className="fixed bottom-6 right-6 p-4 bg-slate-800 dark:bg-white text-white dark:text-slate-900 rounded-full shadow-2xl z-50 hover:scale-110 transition-all duration-300 hover:rotate-12"
      aria-label="Toggle Dark Mode"
    >
      {isDark ? <Sun size={24} /> : <Moon size={24} />}
    </button>
  );
};