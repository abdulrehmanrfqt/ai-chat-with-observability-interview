
import { useState, useCallback, useEffect, useRef } from 'react';
import { type User, type Message, type Session, type Suggestion } from '../types';
import { chatService } from '../services/chatService';
import { storageService } from '../services/storageService';

export const useChat = (user: User) => {
  const [session, setSession] = useState<Session | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isHistoryLoading, setIsHistoryLoading] = useState(true);
  const timingsRef = useRef<{ requestStart?: number, firstTokenAt?: number, completedAt?: number }>({});

  const startNewChat = useCallback(async () => {
    const newSession = await chatService.startChatSession(user._id);
    setSession(newSession);
    setMessages([]);
  }, [user._id]);
  
  useEffect(() => {
    const loadChatHistory = async () => {
      if (!user) return;
      setIsHistoryLoading(true);
      const allSessions = await storageService.getSessions();
      const userSessions = allSessions.filter(s => s.userId === user._id).sort((a,b) => b.startedAt - a.startedAt);
      
      if (userSessions.length > 0) {
          const lastSession = userSessions[0];
          setSession(lastSession);
          const allMessages = await storageService.getMessages();
          const sessionMessages = allMessages.filter(m => m.sessionId === lastSession._id);
          setMessages(sessionMessages);
      } else {
          await startNewChat();
      }
      setIsHistoryLoading(false);
    }
    loadChatHistory();
  }, [user, startNewChat]);

  const sendMessage = useCallback(async (prompt: string) => {
    if (!session || isLoading) return;

    setIsLoading(true);
    timingsRef.current = {};

    const userMessage: Message = {
      _id: `msg_user_${Date.now()}`,
      sessionId: session._id,
      userId: user._id,
      role: 'user',
      text: prompt,
      wordCount: prompt.split(' ').length,
      tokenEst: Math.ceil(prompt.length / 4),
    };

    const streamingAssistantMessage: Message = {
      _id: `msg_assistant_${Date.now()}`,
      sessionId: session._id,
      userId: user._id,
      role: 'assistant',
      text: '',
      wordCount: 0,
      tokenEst: 0,
      isStreaming: true
    };

    setMessages(prev => [...prev, userMessage, streamingAssistantMessage]);

    await chatService.sendMessage(user._id, session._id, prompt, async (chunk) => {
      switch (chunk.type) {
        case 'start':
            timingsRef.current.requestStart = chunk.requestStart;
            break;
        case 'firstTokenAt':
            timingsRef.current.firstTokenAt = chunk.firstTokenAt;
            break;
        case 'token':
          setMessages(prev =>
            prev.map(m =>
              m._id === streamingAssistantMessage._id
                ? { ...m, text: m.text + chunk.text }
                : m
            )
          );
          break;
        case 'done':
          timingsRef.current.completedAt = chunk.completedAt;
          const finalAssistantMessage = await chatService.persistAssistantMessage(
            user._id,
            session._id,
            chunk.fullText,
            chunk.suggestions,
            timingsRef.current as { requestStart: number, firstTokenAt: number, completedAt: number }
          );
          setMessages(prev =>
            prev.map(m =>
              m._id === streamingAssistantMessage._id
                ? { ...finalAssistantMessage, isStreaming: false }
                : m
            )
          );
          setIsLoading(false);
          break;
      }
    });
  }, [session, user._id, isLoading]);

  const handleSuggestionClick = useCallback(async (suggestion: Suggestion) => {
    if (isLoading) return;
    chatService.handleSuggestionClick(suggestion);
    await sendMessage(suggestion.text);
  }, [isLoading, sendMessage]);
  
  const rateSuggestion = useCallback((suggestion: Suggestion, rating: 'up' | 'down') => {
    const newRating = suggestion.rating === rating ? null : rating;
    chatService.rateSuggestion(suggestion, newRating);
    setMessages(prev => prev.map(m => {
        if (m.suggestions) {
            return {
                ...m,
                suggestions: m.suggestions.map(s => s._id === suggestion._id ? {...s, rating: newRating} : s)
            }
        }
        return m;
    }))
  }, []);

  return { messages, isLoading, isHistoryLoading, sendMessage, handleSuggestionClick, rateSuggestion, startNewChat };
};
