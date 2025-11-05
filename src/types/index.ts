export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  isStreaming?: boolean;
}

export interface ChatSettings {
  model: string;
  temperature: number;
  maxTokens: number;
  apiKey: string;
  baseUrl: string;
}

export interface Conversation {
  id: string;
  title: string;
  messages: Message[];
  createdAt: number;
  updatedAt: number;
}

export interface QuickAction {
  id: string;
  title: string;
  description: string;
  prompt: string;
  icon: string;
  category: string;
}

export interface UserFeedback {
  messageId: string;
  type: 'positive' | 'negative';
  timestamp: number;
  comment?: string;
}

export interface BookmarkedMessage {
  messageId: string;
  conversationId: string;
  content: string;
  timestamp: number;
  tags?: string[];
}