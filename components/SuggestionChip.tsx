'use client';

import React from 'react';
import { ThumbsUp, ThumbsDown } from 'lucide-react';
import { type Suggestion } from '../types';

interface SuggestionChipProps {
  suggestion: Suggestion;
  onClick: (suggestion: Suggestion) => void;
  onRate: (suggestion: Suggestion, rating: 'up' | 'down') => void;
}

export const SuggestionChip: React.FC<SuggestionChipProps> = ({ suggestion, onClick, onRate }) => {
  const isUpvoted = suggestion.rating === 'up';
  const isDownvoted = suggestion.rating === 'down';

  return (
    <div className="flex items-center bg-gray-800 rounded-full text-sm group shadow-md">
      <button 
        onClick={() => onClick(suggestion)}
        className="px-4 py-2 text-cyan-300 hover:text-white hover:bg-cyan-800 rounded-l-full transition-colors duration-200"
      >
        {suggestion.text}
      </button>
      <div className="border-l border-gray-600 flex items-center px-1">
        <button
            onClick={() => onRate(suggestion, 'up')}
            className={`p-2 rounded-full transition-colors duration-200 ${isUpvoted ? 'text-cyan-400' : 'text-gray-400 hover:bg-gray-700'}`}
            aria-label="Rate up"
        >
            <ThumbsUp className={`w-4 h-4 ${isUpvoted ? 'fill-current' : ''}`} />
        </button>
        <button
            onClick={() => onRate(suggestion, 'down')}
            className={`p-2 rounded-full transition-colors duration-200 ${isDownvoted ? 'text-red-400' : 'text-gray-400 hover:bg-gray-700'}`}
            aria-label="Rate down"
        >
            <ThumbsDown className={`w-4 h-4 ${isDownvoted ? 'fill-current' : ''}`} />
        </button>
      </div>
    </div>
  );
};