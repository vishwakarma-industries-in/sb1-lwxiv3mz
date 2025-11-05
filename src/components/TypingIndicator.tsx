import React from 'react';
import { Crown, Sparkles } from 'lucide-react';

interface TypingIndicatorProps {
  isVisible: boolean;
  message?: string;
}

const TypingIndicator: React.FC<TypingIndicatorProps> = ({ 
  isVisible, 
  message = "Vishwakarma AI is crafting your response..." 
}) => {
  if (!isVisible) return null;

  return (
    <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-cyan-50 via-teal-50 to-emerald-50 dark:from-cyan-900/20 dark:via-teal-900/20 dark:to-emerald-900/20 rounded-2xl border border-cyan-200 dark:border-cyan-800 animate-pulse">
      <div className="flex space-x-1">
        <div className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
        <div className="w-3 h-3 bg-teal-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
        <div className="w-3 h-3 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
      </div>
      <span className="text-sm text-cyan-600 dark:text-cyan-400 font-medium flex items-center space-x-2">
        <div className="relative">
          <img src="/icon.png" alt="AI" className="w-4 h-4" />
          <Crown className="absolute -top-0.5 -right-0.5 w-2 h-2 text-yellow-500" />
        </div>
        <span>{message}</span>
        <Sparkles className="w-3 h-3 animate-pulse" />
      </span>
    </div>
  );
};

export default TypingIndicator;