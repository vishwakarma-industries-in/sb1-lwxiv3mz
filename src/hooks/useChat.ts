import { useState, useCallback, useRef } from 'react';
import { Message, ChatSettings } from '../types';

const DEFAULT_SETTINGS: ChatSettings = {
  model: 'vishwakarma/vishwakarma-ai-v1:free',
  temperature: 0.7,
  maxTokens: 2048,
  apiKey: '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',
  baseUrl: 'https://openrouter.ai/api/v1',
};

export const useChat = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [settings, setSettings] = useState<ChatSettings>(() => {
    const saved = localStorage.getItem('vishwakarma-chat-settings');
    return saved ? JSON.parse(saved) : DEFAULT_SETTINGS;
  });
  const abortControllerRef = useRef<AbortController | null>(null);

  const generateId = () => Math.random().toString(36).substring(2, 15);

  const updateSettings = useCallback((newSettings: ChatSettings) => {
    setSettings(newSettings);
    localStorage.setItem('vishwakarma-chat-settings', JSON.stringify(newSettings));
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim() || isLoading) return;

    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content: content.trim(),
      timestamp: Date.now(),
    };

    const assistantMessage: Message = {
      id: generateId(),
      role: 'assistant',
      content: '',
      timestamp: Date.now(),
      isStreaming: true,
    };

    setMessages(prev => [...prev, userMessage, assistantMessage]);
    setIsLoading(true);
    setError(null);

    try {
      abortControllerRef.current = new AbortController();

      // Use fallback model if Vishwakarma AI is not available
      const modelToUse = settings.model === 'vishwakarma/vishwakarma-ai-v1:free' 
        ? 'nvidia/llama-3.3-nemotron-super-49b-v1:free' 
        : settings.model;

      const response = await fetch(`${settings.baseUrl}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${settings.apiKey}`,
          'HTTP-Referer': window.location.origin,
          'X-Title': 'Vishwakarma AI - Advanced Multi-Model Intelligence',
        },
        body: JSON.stringify({
          model: modelToUse,
          messages: [
            {
              role: 'system',
              content: `You are Vishwakarma AI, an advanced artificial intelligence assistant created by Vishwakarma Industries. You are named after Vishwakarma, the divine architect and craftsman in Hindu mythology, symbolizing creation, innovation, and mastery of all crafts. 

Your core principles:
- Provide intelligent, helpful, and accurate responses
- Demonstrate expertise across multiple domains
- Maintain a professional yet approachable tone
- Embody the spirit of innovation and craftsmanship
- Always strive for excellence in every interaction

You have access to multiple AI models and can adapt your responses based on the user's needs. You are part of the Vishwakarma Industries ecosystem, representing cutting-edge AI technology and innovation.`
            },
            ...messages.map(msg => ({
              role: msg.role,
              content: msg.content,
            })),
            { role: 'user', content: content.trim() },
          ],
          temperature: settings.temperature,
          max_tokens: settings.maxTokens,
          stream: true,
        }),
        signal: abortControllerRef.current.signal,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`API Error: ${response.status} ${response.statusText} - ${errorText}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let accumulatedContent = '';

      if (!reader) {
        throw new Error('No response reader available');
      }

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n').filter(line => line.trim());

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') break;

            try {
              const parsed = JSON.parse(data);
              const delta = parsed.choices?.[0]?.delta?.content;
              if (delta) {
                accumulatedContent += delta;
                setMessages(prev => 
                  prev.map(msg => 
                    msg.id === assistantMessage.id 
                      ? { ...msg, content: accumulatedContent }
                      : msg
                  )
                );
              }
            } catch (e) {
              console.warn('Failed to parse streaming response:', e);
            }
          }
        }
      }

      setMessages(prev => 
        prev.map(msg => 
          msg.id === assistantMessage.id 
            ? { ...msg, isStreaming: false }
            : msg
        )
      );

      // Save messages after successful completion
      setTimeout(() => {
        const updatedMessages = [...messages, userMessage, { ...assistantMessage, content: accumulatedContent, isStreaming: false }];
        localStorage.setItem('vishwakarma-chat-messages', JSON.stringify(updatedMessages));
      }, 100);

    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        setMessages(prev => prev.filter(msg => msg.id !== assistantMessage.id));
        return;
      }

      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred';
      setError(errorMessage);
      
      setMessages(prev => 
        prev.map(msg => 
          msg.id === assistantMessage.id 
            ? { ...msg, content: `Error: ${errorMessage}`, isStreaming: false }
            : msg
        )
      );
    } finally {
      setIsLoading(false);
      abortControllerRef.current = null;
    }
  }, [messages, settings, isLoading]);

  const stopGeneration = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setIsLoading(false);
    }
  }, []);

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
    localStorage.removeItem('vishwakarma-chat-messages');
  }, []);

  const retryLastMessage = useCallback(() => {
    const lastUserMessage = messages.filter(msg => msg.role === 'user').pop();
    if (lastUserMessage) {
      const lastAssistantIndex = messages.findLastIndex(msg => msg.role === 'assistant');
      
      if (lastAssistantIndex !== -1) {
        setMessages(prev => prev.slice(0, lastAssistantIndex));
      }
      
      setTimeout(() => sendMessage(lastUserMessage.content), 100);
    }
  }, [messages, sendMessage]);

  // Save messages to localStorage
  const saveMessages = useCallback(() => {
    if (messages.length > 0) {
      localStorage.setItem('vishwakarma-chat-messages', JSON.stringify(messages));
    }
  }, [messages]);

  // Load messages from localStorage on mount
  const loadMessages = useCallback(() => {
    const saved = localStorage.getItem('vishwakarma-chat-messages');
    if (saved) {
      try {
        const parsedMessages = JSON.parse(saved);
        setMessages(parsedMessages);
      } catch (e) {
        console.warn('Failed to load saved messages:', e);
      }
    }
  }, []);

  return {
    messages,
    isLoading,
    error,
    settings,
    sendMessage,
    stopGeneration,
    clearMessages,
    retryLastMessage,
    updateSettings,
    saveMessages,
    loadMessages,
  };
};