import React, { useState, useRef, useEffect } from 'react';
import { Send, Square, Paperclip, Mic, Smile, Zap } from 'lucide-react';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  onStopGeneration: () => void;
  isLoading: boolean;
  disabled?: boolean;
}

const ChatInput: React.FC<ChatInputProps> = ({
  onSendMessage,
  onStopGeneration,
  isLoading,
  disabled = false,
}) => {
  const [message, setMessage] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 100)}px`;
    }
  }, [message]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && !disabled) {
      onSendMessage(message.trim());
      setMessage('');
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleFileAttach = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      console.log('File selected:', file.name);
    }
  };

  const handleVoiceInput = () => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition;
      const recognition = new SpeechRecognition();
      
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsRecording(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setMessage(prev => prev + transcript);
        setIsRecording(false);
      };

      recognition.onerror = () => {
        setIsRecording(false);
      };

      recognition.onend = () => {
        setIsRecording(false);
      };

      recognition.start();
    } else {
      alert('Speech recognition is not supported in your browser.');
    }
  };

  const handleEmojiClick = () => {
    const emojis = ['😊', '👍', '❤️', '🎉', '🤔', '💡', '🚀', '✨', '🔥', '💯'];
    const randomEmoji = emojis[Math.floor(Math.random() * emojis.length)];
    setMessage(prev => prev + randomEmoji);
    textareaRef.current?.focus();
  };

  return (
    <div className="border-t border-white/20 dark:border-gray-700/30 glass-effect backdrop-blur-xl">
      <div className="max-w-4xl mx-auto p-4">
        <form onSubmit={handleSubmit} className="relative">
          <div className={`
            relative rounded-2xl transition-all duration-300 ease-out
            ${isFocused 
              ? 'ring-2 ring-cyan-500/50 shadow-xl shadow-cyan-500/10 scale-[1.01]' 
              : 'ring-1 ring-gray-200/50 dark:ring-gray-700/50 shadow-md'
            }
            ${isLoading ? 'ring-orange-500/50 shadow-xl shadow-orange-500/10' : ''}
          `}>
            <div className="flex items-end space-x-3 p-4 glass-effect rounded-2xl">
              {/* Attachment Button */}
              <button
                type="button"
                onClick={handleFileAttach}
                className="flex-shrink-0 w-9 h-9 flex items-center justify-center text-gray-500 hover:text-cyan-600 dark:text-gray-400 dark:hover:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 rounded-xl transition-all duration-200 group"
                title="Attach file"
              >
                <Paperclip className="w-4 h-4 group-hover:rotate-12 transition-transform duration-200" />
              </button>

              <input
                ref={fileInputRef}
                type="file"
                onChange={handleFileChange}
                className="hidden"
                accept="image/*,text/*,.pdf,.doc,.docx"
              />

              {/* Text Input Container */}
              <div className="flex-1 relative">
                <textarea
                  ref={textareaRef}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  placeholder="Type your message here... (Press Enter to send, Shift+Enter for new line)"
                  disabled={disabled}
                  className="w-full px-4 py-3 pr-20 border-0 rounded-xl 
                           bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm
                           text-gray-900 dark:text-white
                           placeholder-gray-500 dark:placeholder-gray-400
                           focus:outline-none resize-none min-h-[44px] max-h-[100px]
                           disabled:opacity-50 disabled:cursor-not-allowed
                           leading-relaxed transition-all duration-200"
                  rows={1}
                />
                
                {/* Right side buttons */}
                <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center space-x-1">
                  <button
                    type="button"
                    onClick={handleEmojiClick}
                    className="w-8 h-8 flex items-center justify-center text-gray-500 hover:text-cyan-600 dark:text-gray-400 dark:hover:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 rounded-lg transition-all duration-200"
                    title="Add emoji"
                  >
                    <Smile className="w-4 h-4" />
                  </button>
                  
                  <button
                    type="button"
                    onClick={handleVoiceInput}
                    className={`w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-200 ${
                      isRecording 
                        ? 'text-red-500 bg-red-50 dark:bg-red-900/20 animate-pulse' 
                        : 'text-gray-500 hover:text-cyan-600 dark:text-gray-400 dark:hover:text-cyan-400 hover:bg-cyan-50 dark:hover:bg-cyan-900/20'
                    }`}
                    title={isRecording ? 'Recording...' : 'Voice input'}
                  >
                    <Mic className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Send/Stop Button */}
              <button
                type={isLoading ? 'button' : 'submit'}
                onClick={isLoading ? onStopGeneration : undefined}
                disabled={disabled || (!message.trim() && !isLoading)}
                className={`
                  flex-shrink-0 w-11 h-11 flex items-center justify-center rounded-xl transition-all duration-300 font-semibold relative overflow-hidden group
                  ${isLoading 
                    ? 'bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white shadow-lg shadow-red-500/30 hover:shadow-red-500/50 scale-105' 
                    : message.trim() 
                      ? 'bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white shadow-lg shadow-cyan-500/30 hover:shadow-cyan-500/50 hover:scale-105' 
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                  }
                `}
                title={isLoading ? 'Stop generation' : 'Send message'}
              >
                {isLoading ? (
                  <Square className="w-5 h-5" />
                ) : (
                  <Send className="w-5 h-5 group-hover:translate-x-0.5 transition-transform duration-200" />
                )}
              </button>
            </div>
          </div>
        </form>

        {/* Compact Helper Text */}
        <div className="mt-3 flex items-center justify-between text-xs text-gray-500 dark:text-gray-400">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1">
              <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-xs font-mono">Enter</kbd>
              <span>to send</span>
            </span>
            <span className="flex items-center space-x-1">
              <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-xs font-mono">Shift+Enter</kbd>
              <span>new line</span>
            </span>
            {isRecording && (
              <span className="flex items-center space-x-1 text-red-500 animate-pulse">
                <div className="w-1.5 h-1.5 bg-red-500 rounded-full"></div>
                <span className="font-medium">Recording...</span>
              </span>
            )}
          </div>
          <div className="text-right">
            <span className="flex items-center space-x-1 text-cyan-600 dark:text-cyan-400 font-medium">
              <img src="/icon.png" alt="Vishwakarma AI" className="w-3 h-3" />
              <span>Vishwakarma AI</span>
              <Zap className="w-3 h-3" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;