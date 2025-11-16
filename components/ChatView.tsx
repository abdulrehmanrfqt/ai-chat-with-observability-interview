
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { RefreshCw, Loader2, MessageCircle, Send } from 'lucide-react';
import { useChat } from '../hooks/useChat';
import { type User } from '../types';
import { MessageBubble } from './MessageBubble';

interface ChatViewProps {
  user: User;
}

export const ChatView: React.FC<ChatViewProps> = ({ user }) => {
  const { messages, isLoading, isHistoryLoading, sendMessage, handleSuggestionClick, rateSuggestion, startNewChat } = useChat(user);
  const [prompt, setPrompt] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = useCallback(() => {
    if (prompt.trim() && !isLoading) {
      sendMessage(prompt);
      setPrompt('');
    }
  }, [prompt, isLoading, sendMessage]);

  const handleKeyPress = useCallback((e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);
  
  const renderContent = () => {
    if (isHistoryLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <Loader2 className="w-12 h-12 mb-4 animate-spin"/>
            <p>Loading conversation with {user.name}...</p>
        </div>
      );
    }
    
    if (messages.length === 0) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-gray-500">
            <MessageCircle className="w-16 h-16 mb-4"/>
            <p>Start a new conversation with {user.name}.</p>
        </div>
      );
    }

    return messages.map((msg) => (
      <MessageBubble 
        key={msg._id} 
        message={msg}
        onSuggestionClick={handleSuggestionClick}
        onSuggestionRate={rateSuggestion}
      />
    ));
  }


  return (
    <div className="flex flex-col h-full bg-gray-900">
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6">
        {renderContent()}
      </div>
      <div className="p-4 bg-gray-800 border-t border-gray-700">
        <div className="relative">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder="Type your message..."
            rows={1}
            className="w-full bg-gray-700 text-white rounded-lg p-3 pr-28 resize-none focus:ring-2 focus:ring-cyan-500 focus:outline-none disabled:opacity-50"
            disabled={isLoading || isHistoryLoading}
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center space-x-2">
            <button onClick={startNewChat} className="p-2 text-gray-400 hover:text-white" title="New Chat" disabled={isLoading || isHistoryLoading}>
              <RefreshCw className="w-5 h-5" />
            </button>
            <button
              onClick={handleSend}
              disabled={isLoading || !prompt.trim() || isHistoryLoading}
              className="bg-cyan-600 text-white rounded-md px-4 py-2 hover:bg-cyan-700 disabled:bg-gray-600 disabled:cursor-not-allowed flex items-center"
            >
              {isLoading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5"/> }
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
