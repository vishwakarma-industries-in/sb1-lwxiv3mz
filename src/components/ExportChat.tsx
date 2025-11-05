import React, { useState } from 'react';
import { Download, FileText, Code, Image, Check, Copy } from 'lucide-react';
import { Message } from '../types';

interface ExportChatProps {
  isOpen: boolean;
  onClose: () => void;
  messages: Message[];
  conversationTitle?: string;
}

const ExportChat: React.FC<ExportChatProps> = ({
  isOpen,
  onClose,
  messages,
  conversationTitle = 'Vishwakarma AI Conversation'
}) => {
  const [exportFormat, setExportFormat] = useState<'txt' | 'json' | 'md' | 'html'>('txt');
  const [includeTimestamps, setIncludeTimestamps] = useState(true);
  const [copied, setCopied] = useState(false);

  const formatTimestamp = (timestamp: number) => {
    return new Date(timestamp).toLocaleString();
  };

  const generateContent = () => {
    switch (exportFormat) {
      case 'txt':
        return messages.map(msg => {
          const timestamp = includeTimestamps ? `[${formatTimestamp(msg.timestamp)}] ` : '';
          const role = msg.role === 'user' ? 'You' : 'Vishwakarma AI';
          return `${timestamp}${role}: ${msg.content}`;
        }).join('\n\n');

      case 'json':
        return JSON.stringify({
          title: conversationTitle,
          exportedAt: new Date().toISOString(),
          messages: messages.map(msg => ({
            role: msg.role,
            content: msg.content,
            timestamp: includeTimestamps ? msg.timestamp : undefined
          }))
        }, null, 2);

      case 'md':
        let markdown = `# ${conversationTitle}\n\n`;
        if (includeTimestamps) {
          markdown += `*Exported on ${new Date().toLocaleString()}*\n\n`;
        }
        markdown += messages.map(msg => {
          const timestamp = includeTimestamps ? `\n*${formatTimestamp(msg.timestamp)}*\n` : '';
          const role = msg.role === 'user' ? '**You**' : '**Vishwakarma AI**';
          return `${timestamp}${role}:\n${msg.content}`;
        }).join('\n\n---\n\n');
        return markdown;

      case 'html':
        const htmlMessages = messages.map(msg => {
          const timestamp = includeTimestamps ? `<small class="timestamp">${formatTimestamp(msg.timestamp)}</small>` : '';
          const role = msg.role === 'user' ? 'You' : 'Vishwakarma AI';
          const roleClass = msg.role === 'user' ? 'user' : 'assistant';
          return `
            <div class="message ${roleClass}">
              ${timestamp}
              <div class="role">${role}:</div>
              <div class="content">${msg.content.replace(/\n/g, '<br>')}</div>
            </div>
          `;
        }).join('');

        return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${conversationTitle}</title>
    <style>
        body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; line-height: 1.6; max-width: 800px; margin: 0 auto; padding: 20px; }
        h1 { color: #0891b2; border-bottom: 2px solid #0891b2; padding-bottom: 10px; }
        .message { margin: 20px 0; padding: 15px; border-radius: 10px; }
        .message.user { background: #f0f9ff; border-left: 4px solid #0891b2; }
        .message.assistant { background: #f0fdf4; border-left: 4px solid #059669; }
        .role { font-weight: bold; margin-bottom: 5px; }
        .timestamp { color: #6b7280; font-size: 0.8em; }
        .content { white-space: pre-wrap; }
    </style>
</head>
<body>
    <h1>${conversationTitle}</h1>
    <p><em>Exported on ${new Date().toLocaleString()}</em></p>
    ${htmlMessages}
</body>
</html>
        `;

      default:
        return '';
    }
  };

  const downloadFile = () => {
    const content = generateContent();
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${conversationTitle.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.${exportFormat}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(generateContent());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-full max-w-2xl border border-gray-200 dark:border-gray-700">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-xl flex items-center justify-center">
              <Download className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                Export Conversation
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Download or copy your chat history
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
          >
            <span className="sr-only">Close</span>
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Format Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Export Format
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { value: 'txt', label: 'Plain Text', icon: FileText, desc: 'Simple text format' },
                { value: 'json', label: 'JSON', icon: Code, desc: 'Structured data' },
                { value: 'md', label: 'Markdown', icon: FileText, desc: 'Formatted text' },
                { value: 'html', label: 'HTML', icon: Image, desc: 'Web page' }
              ].map((format) => (
                <button
                  key={format.value}
                  onClick={() => setExportFormat(format.value as any)}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 text-left ${
                    exportFormat === format.value
                      ? 'border-cyan-500 bg-cyan-50 dark:bg-cyan-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <format.icon className="w-5 h-5 text-cyan-600" />
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white">
                        {format.label}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {format.desc}
                      </div>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Options */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Options
            </label>
            <div className="space-y-3">
              <label className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={includeTimestamps}
                  onChange={(e) => setIncludeTimestamps(e.target.checked)}
                  className="w-4 h-4 text-cyan-600 border-gray-300 rounded focus:ring-cyan-500"
                />
                <span className="text-sm text-gray-700 dark:text-gray-300">
                  Include timestamps
                </span>
              </label>
            </div>
          </div>

          {/* Preview */}
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
              Preview
            </label>
            <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-4 max-h-40 overflow-y-auto">
              <pre className="text-xs text-gray-600 dark:text-gray-400 whitespace-pre-wrap">
                {generateContent().slice(0, 500)}
                {generateContent().length > 500 && '...'}
              </pre>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between p-6 border-t border-gray-200 dark:border-gray-700">
          <div className="text-sm text-gray-500 dark:text-gray-400">
            {messages.length} messages • {Math.round(generateContent().length / 1024)}KB
          </div>
          <div className="flex space-x-3">
            <button
              onClick={copyToClipboard}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl transition-colors"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-green-500" />
                  <span className="text-green-500">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy</span>
                </>
              )}
            </button>
            <button
              onClick={downloadFile}
              className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-cyan-500 to-teal-600 hover:from-cyan-600 hover:to-teal-700 text-white rounded-xl transition-all duration-200"
            >
              <Download className="w-4 h-4" />
              <span>Download</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExportChat;