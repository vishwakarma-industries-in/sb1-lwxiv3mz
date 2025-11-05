import React, { useState } from 'react';
import { User, Crown, Building2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus, vs } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Message } from '../types';
import { useTheme } from '../hooks/useTheme';
import MessageActions from './MessageActions';
import TypingIndicator from './TypingIndicator';

interface ChatMessageProps {
  message: Message;
  onRetry?: () => void;
  canRetry?: boolean;
  onFeedback?: (messageId: string, feedback: 'positive' | 'negative') => void;
  onBookmark?: (messageId: string) => void;
  onReport?: (messageId: string) => void;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ 
  message, 
  onRetry, 
  canRetry,
  onFeedback,
  onBookmark,
  onReport
}) => {
  const { actualTheme } = useTheme();
  const isUser = message.role === 'user';
  const isStreaming = message.isStreaming;

  return (
    <div className={`
      group relative transition-all duration-500 ease-out
      ${isUser 
        ? 'bg-transparent' 
        : 'bg-gradient-to-r from-gray-50/60 via-cyan-50/40 to-teal-50/30 dark:from-gray-800/40 dark:via-cyan-900/20 dark:to-teal-900/20'
      }
      hover:bg-opacity-80 backdrop-blur-sm
    `}>
      <div className="max-w-5xl mx-auto px-8 py-10">
        <div className="flex space-x-8">
          {/* Enhanced Avatar with Vishwakarma Branding */}
          <div className={`
            flex-shrink-0 w-12 h-12 rounded-3xl flex items-center justify-center relative
            ${isUser 
              ? 'bg-gradient-to-br from-cyan-500 via-teal-600 to-emerald-600 shadow-xl shadow-cyan-500/30' 
              : 'bg-white dark:bg-gray-800 shadow-xl shadow-gray-500/30 p-2'
            }
            hover:scale-110 transition-all duration-300 floating
          `}>
            {isUser ? (
              <User className="w-6 h-6 text-white" />
            ) : (
              <div className="relative w-full h-full">
                <img src="/icon.png" alt="Vishwakarma AI" className="w-full h-full object-contain" />
                <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                  <Crown className="w-1.5 h-1.5 text-white" />
                </div>
              </div>
            )}
            
            {/* Enhanced status indicator */}
            {!isUser && (
              <div className={`
                absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-3 border-white dark:border-gray-900
                ${isStreaming 
                  ? 'bg-gradient-to-r from-orange-400 to-red-500 animate-pulse' 
                  : 'bg-gradient-to-r from-emerald-400 to-teal-500'
                }
                shadow-lg
              `}>
                {!isStreaming && <div className="w-2 h-2 bg-white rounded-full mx-auto mt-0.5"></div>}
              </div>
            )}
          </div>

          {/* Message Content */}
          <div className="flex-1 min-w-0">
            {/* Enhanced Header with Vishwakarma Branding */}
            <div className="flex items-center space-x-4 mb-4">
              <div className="flex items-center space-x-2">
                <span className="text-lg font-bold text-gray-900 dark:text-white">
                  {isUser ? 'You' : 'Vishwakarma AI'}
                </span>
                {!isUser && (
                  <div className="flex items-center space-x-1">
                    <Crown className="w-3 h-3 text-yellow-500" />
                    <span className="text-xs text-gray-500 dark:text-gray-400 font-medium">Premium AI</span>
                  </div>
                )}
              </div>
              <span className="text-xs text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-3 py-1.5 rounded-full font-medium">
                {new Date(message.timestamp).toLocaleTimeString([], { 
                  hour: '2-digit', 
                  minute: '2-digit' 
                })}
              </span>
              {!isUser && !isStreaming && (
                <span className="text-xs text-emerald-600 dark:text-emerald-400 bg-gradient-to-r from-emerald-100 to-teal-100 dark:from-emerald-900/30 dark:to-teal-900/30 px-3 py-1.5 rounded-full font-semibold flex items-center space-x-1">
                  <img src="/icon.png" alt="AI" className="w-3 h-3" />
                  <span>Complete</span>
                </span>
              )}
            </div>

            {/* Enhanced Message Body */}
            <div className="prose-enhanced max-w-none">
              {isUser ? (
                <div className="text-gray-900 dark:text-white whitespace-pre-wrap text-lg leading-relaxed font-medium">
                  {message.content}
                </div>
              ) : (
                <div className="text-gray-800 dark:text-gray-200">
                  <ReactMarkdown
                    components={{
                      code({ node, inline, className, children, ...props }) {
                        const match = /language-(\w+)/.exec(className || '');
                        return !inline && match ? (
                          <div className="relative group my-6">
                            <SyntaxHighlighter
                              style={actualTheme === 'dark' ? vscDarkPlus : vs}
                              language={match[1]}
                              PreTag="div"
                              className="rounded-2xl !bg-gray-900 dark:!bg-gray-800 border-2 border-gray-200 dark:border-gray-700 shadow-xl"
                              customStyle={{
                                padding: '2rem',
                                fontSize: '0.9rem',
                                lineHeight: '1.6',
                              }}
                              {...props}
                            >
                              {String(children).replace(/\n$/, '')}
                            </SyntaxHighlighter>
                            <button
                              onClick={() => navigator.clipboard.writeText(String(children))}
                              className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-all duration-300 p-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl text-sm font-semibold shadow-lg hover:scale-105"
                            >
                              Copy Code
                            </button>
                          </div>
                        ) : (
                          <code className={`${className} bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 px-2 py-1 rounded-lg text-sm font-mono border border-gray-300 dark:border-gray-600`} {...props}>
                            {children}
                          </code>
                        );
                      },
                      h1: ({ children }) => <h1 className="text-3xl font-bold mt-8 mb-6 text-gray-900 dark:text-white">{children}</h1>,
                      h2: ({ children }) => <h2 className="text-2xl font-bold mt-7 mb-5 text-gray-900 dark:text-white">{children}</h2>,
                      h3: ({ children }) => <h3 className="text-xl font-semibold mt-6 mb-4 text-gray-900 dark:text-white">{children}</h3>,
                      p: ({ children }) => <p className="mb-5 leading-relaxed text-lg">{children}</p>,
                      ul: ({ children }) => <ul className="list-disc list-inside mb-5 space-y-2 text-lg">{children}</ul>,
                      ol: ({ children }) => <ol className="list-decimal list-inside mb-5 space-y-2 text-lg">{children}</ol>,
                      blockquote: ({ children }) => (
                        <blockquote className="border-l-4 border-cyan-500 pl-6 py-4 my-6 bg-gradient-to-r from-cyan-50 to-teal-50 dark:from-cyan-900/20 dark:to-teal-900/20 rounded-r-xl shadow-lg">
                          {children}
                        </blockquote>
                      ),
                    }}
                  >
                    {message.content}
                  </ReactMarkdown>
                </div>
              )}
              
              {/* Enhanced streaming indicator with Vishwakarma branding */}
              {isStreaming && (
                <div className="mt-6">
                  <TypingIndicator isVisible={true} message="Vishwakarma AI is crafting your response..." />
                </div>
              )}
            </div>

            {/* Enhanced Actions with Vishwakarma branding */}
            {!isUser && !isStreaming && (
              <div className="mt-6">
                <MessageActions
                  messageId={message.id}
                  content={message.content}
                  onRetry={canRetry ? onRetry : undefined}
                  canRetry={canRetry}
                  onFeedback={onFeedback}
                  onBookmark={onBookmark}
                  onReport={onReport}
                />
                {/* Vishwakarma Attribution */}
                <div className="mt-4 pt-3 border-t border-gray-200/30 dark:border-gray-700/30">
                  <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
                    <div className="flex items-center space-x-2">
                      <Building2 className="w-3 h-3" />
                      <span>Powered by Vishwakarma Industries</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <img src="/icon.png" alt="Vishwakarma AI" className="w-3 h-3" />
                      <span>Vishwakarma AI v1.0</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;