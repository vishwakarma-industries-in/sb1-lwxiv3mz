import { useState, useCallback } from 'react';
import { Conversation, Message } from '../types';

export const useConversations = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [currentConversationId, setCurrentConversationId] = useState<string | null>(null);

  const createConversation = useCallback((title: string, messages: Message[] = []) => {
    const newConversation: Conversation = {
      id: Math.random().toString(36).substring(2, 15),
      title,
      messages,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };

    setConversations(prev => [newConversation, ...prev]);
    setCurrentConversationId(newConversation.id);
    return newConversation;
  }, []);

  const updateConversation = useCallback((id: string, updates: Partial<Conversation>) => {
    setConversations(prev => prev.map(conv => 
      conv.id === id 
        ? { ...conv, ...updates, updatedAt: Date.now() }
        : conv
    ));
  }, []);

  const deleteConversation = useCallback((id: string) => {
    setConversations(prev => prev.filter(conv => conv.id !== id));
    if (currentConversationId === id) {
      setCurrentConversationId(null);
    }
  }, [currentConversationId]);

  const addMessageToConversation = useCallback((conversationId: string, message: Message) => {
    setConversations(prev => prev.map(conv => 
      conv.id === conversationId
        ? { 
            ...conv, 
            messages: [...conv.messages, message],
            updatedAt: Date.now()
          }
        : conv
    ));
  }, []);

  const getCurrentConversation = useCallback(() => {
    return conversations.find(conv => conv.id === currentConversationId) || null;
  }, [conversations, currentConversationId]);

  const loadConversations = useCallback(() => {
    const saved = localStorage.getItem('vishwakarma-conversations');
    if (saved) {
      try {
        const parsedConversations = JSON.parse(saved);
        setConversations(parsedConversations);
      } catch (e) {
        console.warn('Failed to load conversations:', e);
      }
    }
  }, []);

  const saveConversations = useCallback(() => {
    localStorage.setItem('vishwakarma-conversations', JSON.stringify(conversations));
  }, [conversations]);

  return {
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
  };
};