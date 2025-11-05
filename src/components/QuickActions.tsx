import React, { useState } from 'react';
import { Zap, Code, FileText, Lightbulb, Calculator, Mail, BookOpen, Palette } from 'lucide-react';

interface QuickActionsProps {
  onActionSelect: (prompt: string) => void;
}

const QuickActions: React.FC<QuickActionsProps> = ({ onActionSelect }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const quickActions = [
    {
      icon: Code,
      title: 'Code Helper',
      description: 'Debug, explain, or write code',
      prompt: 'I need help with coding. Please ask me what programming language and what specific help I need.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: FileText,
      title: 'Writing Assistant',
      description: 'Essays, emails, and content',
      prompt: 'I need help with writing. Please ask me what type of content I want to create and the topic.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: Lightbulb,
      title: 'Creative Ideas',
      description: 'Brainstorm and innovate',
      prompt: 'I need creative ideas and brainstorming help. Please ask me about the topic or project I\'m working on.',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: Calculator,
      title: 'Math & Analysis',
      description: 'Solve problems step by step',
      prompt: 'I need help with math or data analysis. Please ask me about the specific problem or concept I\'m working with.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Mail,
      title: 'Professional Writing',
      description: 'Business communications',
      prompt: 'I need help writing professional content. Please ask me about the type of document and context.',
      color: 'from-indigo-500 to-blue-500'
    },
    {
      icon: BookOpen,
      title: 'Learning & Research',
      description: 'Explain complex topics',
      prompt: 'I want to learn about a topic. Please ask me what subject I\'m interested in and my current knowledge level.',
      color: 'from-teal-500 to-cyan-500'
    }
  ];

  return (
    <div className="mb-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
          Quick Actions
        </h3>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-xs text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-medium"
        >
          {isExpanded ? 'Show Less' : 'Show All'}
        </button>
      </div>
      
      <div className={`grid grid-cols-2 gap-2 transition-all duration-300 ${
        isExpanded ? 'grid-rows-3' : 'grid-rows-2 overflow-hidden'
      }`}>
        {quickActions.slice(0, isExpanded ? 6 : 4).map((action, index) => (
          <button
            key={index}
            onClick={() => onActionSelect(action.prompt)}
            className="group p-3 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:border-cyan-200 dark:hover:border-cyan-700 hover:shadow-md transition-all duration-200 text-left"
          >
            <div className="flex items-start space-x-2">
              <div className={`w-8 h-8 bg-gradient-to-br ${action.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-200`}>
                <action.icon className="w-4 h-4 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-gray-900 dark:text-white text-xs group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {action.title}
                </h4>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 line-clamp-2">
                  {action.description}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;