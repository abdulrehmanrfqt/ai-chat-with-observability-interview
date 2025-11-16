
import React, { type ReactNode } from 'react';

interface CardProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ title, children, className = '' }) => {
  return (
    <div className={`bg-gray-800 rounded-lg shadow-lg p-4 ${className}`}>
      <h3 className="text-md font-semibold text-cyan-400 mb-3">{title}</h3>
      <div className="text-gray-300">{children}</div>
    </div>
  );
};
