import React, { useState, useEffect } from 'react';
import { MessageSquare, Settings, Trash2, Plus, Moon, Sun, Monitor, X, History, Search, Download, Archive } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { Conversation } from '../types';
import Logo from './Logo';
import QuickActions from './QuickActions';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
  onNewChat: () => void;
  onClearChat: () => void;
  onOpenSettings: () => void;
  onOpenHistory?: () => void;
  onOpenExport?: () => void;
  onQuickAction?: (prompt: string) => void;
  conversations?: Conversation[];
  onSelectConversation?: (conversation: Conversation) => void;
  currentConversationId?: string;
}

const Sidebar: React.FC<SidebarProps> = ({
  isOpen,
  onClose,
  onNewChat,
  onClearChat,
  onOpenSettings,
  onOpenHistory,
  onOpenExport,
  onQuickAction,
  conversations = [],
  onSelectConversation,
  currentConversationId,
}) => {
  const { theme, setTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState('');

  const themeOptions = [
    { value: 'light', icon: Sun, label: 'Light' },
    { value: 'dark', icon: Moon, label: 'Dark' },
    { value: 'system', icon: Monitor, label: 'System' },
  ];

  const recentConversations = conversations.slice(0, 3);

  const handleConversationClick = (conversation: Conversation) => {
    if (onSelectConversation) {
      onSelectConversation(conversation);
    }
    onClose();
  };

  const handleQuickAction = (prompt: string) => {
    if (onQuickAction) {
      onQuickAction(prompt);
    }
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      <div className={`
        fixed left-0 top-0 h-full w-72 bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl
        border-r border-gray-200/50 dark:border-gray-700/50
        transform transition-all duration-300 ease-out z-50
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-0
        shadow-xl lg:shadow-none
      `}>
        <div className="flex flex-col h-full">
          {/* Header with Logo */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200/50 dark:border-gray-700/50">
            <Logo size="sm" />
            <button
              onClick={onClose}
              className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <X className="w-4 h-4 text-gray-600 dark:text-gray-400" />
            </button>
          </div>

          {/* New Chat Button */}
          <div className="p-4">
            <button
              onClick={() => {
                onNewChat();
                onClose();
              }}
              className="w-full bg-gradient-to-r from-cyan-500 via-teal-600 to-emerald-600 hover:from-cyan-600 hover:via-teal-700 hover:to-emerald-700 flex items-center justify-center space-x-2 px-4 py-3 rounded-xl font-semibold text-white shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              <Plus className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
              <span>New Chat</span>
            </button>
          </div>

          {/* Quick Actions */}
          {onQuickAction && (
            <div className="px-4">
              <QuickActions onActionSelect={handleQuickAction} />
            </div>
          )}

          {/* Recent Conversations */}
          {recentConversations.length > 0 && (
            <div className="px-4 mb-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
                  Recent Chats
                </h2>
                {onOpenHistory && (
                  <button
                    onClick={() => {
                      onOpenHistory();
                      onClose();
                    }}
                    className="text-xs text-cyan-600 dark:text-cyan-400 hover:text-cyan-700 dark:hover:text-cyan-300 font-medium"
                  >
                    View All
                  </button>
                )}
              </div>
              
              <div className="space-y-1">
                {recentConversations.map((conversation) => (
                  <button
                    key={conversation.id}
                    onClick={() => handleConversationClick(conversation)}
                    className={`w-full text-left p-2 rounded-lg transition-all duration-200 group border ${
                      currentConversationId === conversation.id
                        ? 'bg-cyan-50 dark:bg-cyan-900/20 border-cyan-200 dark:border-cyan-700'
                        : 'hover:bg-gray-50 dark:hover:bg-gray-800/50 border-transparent hover:border-gray-200 dark:hover:border-gray-700'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <MessageSquare className="w-3 h-3 text-gray-400 group-hover:text-cyan-500 transition-colors" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-white truncate group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                          {conversation.title}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {conversation.messages.length} messages
                        </p>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Spacer */}
          <div className="flex-1"></div>

          {/* Theme Selector */}
          <div className="p-4 border-t border-gray-200/50 dark:border-gray-700/50">
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide">
                Appearance
              </h3>
              <div className="grid grid-cols-3 gap-1">
                {themeOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setTheme(option.value as any)}
                    className={`
                      flex flex-col items-center space-y-1 p-2 rounded-lg text-xs font-medium transition-all duration-200
                      ${theme === option.value 
                        ? 'bg-gradient-to-br from-cyan-500 to-teal-600 text-white shadow-md' 
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                      }
                    `}
                  >
                    <option.icon className="w-3 h-3" />
                    <span>{option.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Actions */}
          <div className="p-4 border-t border-gray-200/50 dark:border-gray-700/50 space-y-2">
            {onOpenHistory && (
              <button
                onClick={() => {
                  onOpenHistory();
                  onClose();
                }}
                className="w-full flex items-center space-x-2 px-3 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 group"
              >
                <History className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                <span className="font-medium text-sm">Chat History</span>
              </button>
            )}

            {onOpenExport && (
              <button
                onClick={() => {
                  onOpenExport();
                  onClose();
                }}
                className="w-full flex items-center space-x-2 px-3 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 group"
              >
                <Download className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
                <span className="font-medium text-sm">Export Chat</span>
              </button>
            )}

            <button
              onClick={() => {
                onClearChat();
                onClose();
              }}
              className="w-full flex items-center space-x-2 px-3 py-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-all duration-200 group"
            >
              <Trash2 className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
              <span className="font-medium text-sm">Clear All Chats</span>
            </button>

            <button
              onClick={() => {
                onOpenSettings();
                onClose();
              }}
              className="w-full flex items-center space-x-2 px-3 py-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 group"
            >
              <Settings className="w-4 h-4 group-hover:rotate-90 transition-transform duration-300" />
              <span className="font-medium text-sm">Settings</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;