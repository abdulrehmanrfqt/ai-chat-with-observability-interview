'use client';

import React from 'react';
import { User } from 'lucide-react';
import { type User as UserType } from '../types';

interface UserSwitcherProps {
  users: UserType[];
  currentUser: UserType;
  onUserChange: (userId: string) => void;
}

export const UserSwitcher: React.FC<UserSwitcherProps> = ({ users, currentUser, onUserChange }) => {
  return (
    <div className="flex items-center space-x-2">
      <User className="w-6 h-6 text-gray-400" />
      <select
        value={currentUser._id}
        onChange={(e) => onUserChange(e.target.value)}
        className="bg-gray-700 text-white rounded-md p-2 border border-gray-600 focus:ring-2 focus:ring-cyan-500 focus:outline-none"
      >
        {users.map(user => (
          <option key={user._id} value={user._id}>
            {user.name}
          </option>
        ))}
      </select>
    </div>
  );
};
