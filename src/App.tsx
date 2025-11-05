import React, { useState, useEffect, useRef } from 'react';
import { Menu, Zap } from 'lucide-react';
import Sidebar from './components/Sidebar';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import Settings from './components/Settings';
import WelcomeScreen from './components/WelcomeScreen';
import ConversationHistory from './components/ConversationHistory';
import ExportChat from './components/ExportChat';
import Logo from './components/Logo';
import { useChat } from './hooks/useChat';
import { useTheme } from './hooks/useTheme';
import { useConversations } from './hooks/useConversations';

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const {
    messages,
    isLoading,
    error,
    settings,
    sendMessage,
    stopGeneration,
    clearMessages,
    retryLastMessage,
    updateSettings,
    loadMessages,
  } = useChat();

  const { actualTheme } = useTheme();

  const {
    conversations,
    currentConversationId,
    setCurrentConversationId,
    createConversation,
    updateConversation,
    deleteConversation,
    addMessageToConversation,
    getCurrentConversation,
    loadConversations,
    saveConversations
  } = useConversations();

  // Load saved data on mount
  useEffect(() => {
    loadMessages();
    loadConversations();
  }, [loadMessages, loadConversations]);

  // Save conversations when they change
  useEffect(() => {
    saveConversations();
  }, [conversations, saveConversations]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleNewChat = () => {
    clearMessages();
    setCurrentConversationId(null);
    setSidebarOpen(false);
  };

  const handleClearChat = () => {
    if (window.confirm('Are you sure you want to clear all chat history? This action cannot be undone.')) {
      clearMessages();
      setCurrentConversationId(null);
    }
    setSidebarOpen(false);
  };

  const handleOpenSettings = () => {
    setSettingsOpen(true);
    setSidebarOpen(false);
  };

  const handleOpenHistory = () => {
    setHistoryOpen(true);
    setSidebarOpen(false);
  };

  const handleOpenExport = () => {
    setExportOpen(true);
    setSidebarOpen(false);
  };

  const handleExampleClick = (text: string) => {
    sendMessage(text);
  };

  const handleQuickAction = (prompt: string) => {
    sendMessage(prompt);
  };

  const handleSelectConversation = (conversation: any) => {
    // This would load the conversation messages
    // For now, we'll just set the current conversation
    setCurrentConversationId(conversation.id);
  };

  const handleDeleteConversation = (id: string) => {
    if (window.confirm('Are you sure you want to delete this conversation?')) {
      deleteConversation(id);
    }
  };

  const handleMessageFeedback = (messageId: string, feedback: 'positive' | 'negative') => {
    console.log('Message feedback:', messageId, feedback);
    // Implement feedback storage/API call here
  };

  const handleMessageBookmark = (messageId: string) => {
    console.log('Message bookmarked:', messageId);
    // Implement bookmark storage here
  };

  const handleMessageReport = (messageId: string) => {
    console.log('Message reported:', messageId);
    // Implement report functionality here
  };

  const lastAssistantMessage = messages.filter(m => m.role === 'assistant').pop();
  const canRetry = !isLoading && lastAssistantMessage && !lastAssistantMessage.isStreaming;

  return (
    <div className={`flex h-screen bg-gradient-to-br from-slate-50 via-cyan-50 to-teal-100 dark:from-gray-900 dark:via-slate-900 dark:to-gray-800 ${actualTheme} relative overflow-hidden`}>
      {/* Enhanced animated background elements with brand colors */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-cyan-400/20 to-teal-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-teal-400/20 to-emerald-600/20 rounded-full blur-3xl animate-pulse animation-delay-200"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-cyan-400/10 to-emerald-600/10 rounded-full blur-3xl animate-pulse animation-delay-300"></div>
      </div>

      {/* Enhanced Sidebar with new features */}
      <Sidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        onNewChat={handleNewChat}
        onClearChat={handleClearChat}
        onOpenSettings={handleOpenSettings}
        onOpenHistory={handleOpenHistory}
        onOpenExport={handleOpenExport}
        onQuickAction={handleQuickAction}
        conversations={conversations}
        onSelectConversation={handleSelectConversation}
        currentConversationId={currentConversationId}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col lg:ml-0 relative z-10">
        {/* Enhanced Header with brand identity */}
        <header className="glass-effect border-b border-white/20 dark:border-gray-700/30 px-6 py-4 shadow-lg backdrop-blur-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-3 hover:bg-white/20 dark:hover:bg-gray-800/50 rounded-2xl transition-all duration-300 group glow-on-hover"
              >
                <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors duration-300" />
              </button>
              
              <div className="lg:hidden">
                <Logo size="sm" />
              </div>
            </div>

            {/* Enhanced status indicator with brand colors */}
            <div className="flex items-center space-x-4">
              {isLoading && (
                <div className="flex items-center space-x-3 text-sm text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-900/20 px-4 py-2 rounded-full border border-orange-200 dark:border-orange-800">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-orange-500 rounded-full typing-indicator"></div>
                    <div className="w-2 h-2 bg-orange-500 rounded-full typing-indicator"></div>
                    <div className="w-2 h-2 bg-orange-500 rounded-full typing-indicator"></div>
                  </div>
                  <span className="font-semibold">AI is thinking...</span>
                </div>
              )}
              
              <div className="hidden sm:flex items-center space-x-3 text-sm text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-4 py-2 rounded-full border border-emerald-200 dark:border-emerald-800">
                <div className="relative">
                  <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
                  <div className="absolute inset-0 w-3 h-3 bg-emerald-500 rounded-full animate-ping opacity-75"></div>
                </div>
                <span className="font-semibold">Online & Ready</span>
                <Zap className="w-4 h-4" />
              </div>
            </div>
          </div>
        </header>

        {/* Chat Area with enhanced styling */}
        <div className="flex-1 overflow-y-auto relative">
          {messages.length === 0 ? (
            <WelcomeScreen onExampleClick={handleExampleClick} />
          ) : (
            <div className="relative">
              {messages.map((message, index) => (
                <div
                  key={message.id}
                  className="slide-in-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <ChatMessage
                    message={message}
                    onRetry={index === messages.length - 1 && canRetry ? retryLastMessage : undefined}
                    canRetry={index === messages.length - 1 && canRetry}
                    onFeedback={handleMessageFeedback}
                    onBookmark={handleMessageBookmark}
                    onReport={handleMessageReport}
                  />
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Enhanced Error Display with brand styling */}
        {error && (
          <div className="mx-6 mb-4 scale-in">
            <div className="bg-gradient-to-r from-red-50 via-red-100 to-red-50 dark:from-red-900/30 dark:via-red-800/30 dark:to-red-900/30 border-2 border-red-200 dark:border-red-700 rounded-2xl p-6 shadow-lg backdrop-blur-sm">
              <div className="flex items-start space-x-4">
                <div className="w-8 h-8 bg-gradient-to-br from-red-500 to-red-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1 shadow-lg">
                  <span className="text-white text-sm font-bold">!</span>
                </div>
                <div className="flex-1">
                  <h4 className="text-lg font-bold text-red-800 dark:text-red-200 mb-2">
                    Oops! Something went wrong
                  </h4>
                  <p className="text-sm text-red-700 dark:text-red-300 mb-4 leading-relaxed">
                    {error}
                  </p>
                  <button
                    onClick={() => window.location.reload()}
                    className="inline-flex items-center space-x-2 text-sm text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-200 font-semibold transition-colors duration-200"
                  >
                    <span>Try refreshing the page</span>
                    <Zap className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Enhanced Chat Input */}
        <ChatInput
          onSendMessage={sendMessage}
          onStopGeneration={stopGeneration}
          isLoading={isLoading}
          disabled={false}
        />
      </div>

      {/* Enhanced Modals */}
      <Settings
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={updateSettings}
      />

      <ConversationHistory
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
        conversations={conversations}
        onSelectConversation={handleSelectConversation}
        onDeleteConversation={handleDeleteConversation}
      />

      <ExportChat
        isOpen={exportOpen}
        onClose={() => setExportOpen(false)}
        messages={messages}
        conversationTitle={getCurrentConversation()?.title || 'Vishwakarma AI Conversation'}
      />
    </div>
  );
}

export default App;