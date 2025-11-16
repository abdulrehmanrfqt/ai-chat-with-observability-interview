'use client';

import React from 'react';
import { type Message, type Suggestion } from '../types';
import { SuggestionChip } from './SuggestionChip';
import { Icon } from './shared/Icon';

interface MessageBubbleProps {
  message: Message;
  onSuggestionClick: (suggestion: Suggestion) => void;
  onSuggestionRate: (suggestion: Suggestion, rating: 'up' | 'down') => void;
}

const TypingIndicator: React.FC = () => (
    <div className="flex items-center space-x-1">
        <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
        <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
        <span className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce"></span>
    </div>
);


export const MessageBubble: React.FC<MessageBubbleProps> = ({ message, onSuggestionClick, onSuggestionRate }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`flex items-start gap-4 ${isUser ? 'justify-end' : ''}`}>
      {!isUser && (
        <div className="w-10 h-10 rounded-full bg-cyan-800 flex items-center justify-center flex-shrink-0">
          <span className="text-xl">🤖</span>
        </div>
      )}
      <div className={`max-w-xl flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
        <div className={`rounded-2xl px-5 py-3 ${isUser ? 'bg-cyan-600 text-white rounded-br-none' : 'bg-gray-700 text-gray-200 rounded-bl-none'}`}>
          {message.isStreaming && message.text.length === 0 ? <TypingIndicator /> : <p className="whitespace-pre-wrap">{message.text}</p>}
        </div>
        {!isUser && message.suggestions && message.suggestions.length > 0 && !message.isStreaming && (
            <div className="mt-4 flex flex-wrap gap-2">
                {message.suggestions.map(suggestion => (
                    <SuggestionChip 
                        key={suggestion._id} 
                        suggestion={suggestion} 
                        onClick={onSuggestionClick}
                        onRate={onSuggestionRate}
                    />
                ))}
            </div>
        )}
      </div>
      {isUser && (
        <div className="w-10 h-10 rounded-full bg-gray-600 flex items-center justify-center flex-shrink-0">
            <Icon name="user" className="w-6 h-6"/>
        </div>
      )}
    </div>
  );
};