import React, { useState } from 'react';
import { Copy, Check, RotateCcw, ThumbsUp, ThumbsDown, Share, Bookmark, Flag } from 'lucide-react';

interface MessageActionsProps {
  messageId: string;
  content: string;
  onRetry?: () => void;
  canRetry?: boolean;
  onFeedback?: (messageId: string, feedback: 'positive' | 'negative') => void;
  onBookmark?: (messageId: string) => void;
  onReport?: (messageId: string) => void;
}

const MessageActions: React.FC<MessageActionsProps> = ({
  messageId,
  content,
  onRetry,
  canRetry,
  onFeedback,
  onBookmark,
  onReport
}) => {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<'positive' | 'negative' | null>(null);
  const [bookmarked, setBookmarked] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy message:', err);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Vishwakarma AI Response',
          text: content,
        });
      } catch (err) {
        console.error('Failed to share:', err);
      }
    } else {
      // Fallback to copy
      handleCopy();
    }
  };

  const handleFeedback = (type: 'positive' | 'negative') => {
    setFeedback(type);
    onFeedback?.(messageId, type);
  };

  const handleBookmark = () => {
    setBookmarked(!bookmarked);
    onBookmark?.(messageId);
  };

  return (
    <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200/50 dark:border-gray-700/50">
      <div className="flex items-center space-x-2">
        <button
          onClick={handleCopy}
          className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 group"
          title="Copy message"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-500" />
              <span className="text-emerald-500 font-medium">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
              <span className="font-medium">Copy</span>
            </>
          )}
        </button>

        {canRetry && onRetry && (
          <button
            onClick={onRetry}
            className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 group"
            title="Regenerate response"
          >
            <RotateCcw className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
            <span className="font-medium">Retry</span>
          </button>
        )}

        <button
          onClick={handleShare}
          className="flex items-center space-x-2 px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-all duration-200 group"
          title="Share message"
        >
          <Share className="w-4 h-4 group-hover:scale-110 transition-transform duration-200" />
          <span className="font-medium">Share</span>
        </button>

        <button
          onClick={handleBookmark}
          className={`flex items-center space-x-2 px-3 py-2 text-sm rounded-lg transition-all duration-200 group ${
            bookmarked
              ? 'text-cyan-600 bg-cyan-50 dark:bg-cyan-900/20'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:bg-gray-100 dark:hover:bg-gray-800'
          }`}
          title="Bookmark message"
        >
          <Bookmark className={`w-4 h-4 transition-transform duration-200 ${bookmarked ? 'fill-current' : 'group-hover:scale-110'}`} />
          <span className="font-medium">{bookmarked ? 'Saved' : 'Save'}</span>
        </button>
      </div>

      <div className="flex items-center space-x-2">
        <button
          onClick={() => handleFeedback('positive')}
          className={`p-2 rounded-lg transition-all duration-200 ${
            feedback === 'positive'
              ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 scale-110'
              : 'text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 hover:scale-105'
          }`}
          title="Good response"
        >
          <ThumbsUp className="w-4 h-4" />
        </button>

        <button
          onClick={() => handleFeedback('negative')}
          className={`p-2 rounded-lg transition-all duration-200 ${
            feedback === 'negative'
              ? 'text-red-600 bg-red-50 dark:bg-red-900/20 scale-110'
              : 'text-gray-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 hover:scale-105'
          }`}
          title="Poor response"
        >
          <ThumbsDown className="w-4 h-4" />
        </button>

        <button
          onClick={() => onReport?.(messageId)}
          className="p-2 text-gray-400 hover:text-orange-600 hover:bg-orange-50 dark:hover:bg-orange-900/20 rounded-lg transition-all duration-200 hover:scale-105"
          title="Report issue"
        >
          <Flag className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default MessageActions;