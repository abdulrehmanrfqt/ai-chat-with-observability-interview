'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { Loader2, MessageCircle, LayoutDashboard } from 'lucide-react';
import { ChatView } from '../components/ChatView';
import { DashboardView } from '../components/DashboardView';
import { UserSwitcher } from '../components/UserSwitcher';
import { type User, type View } from '../types';
import { storageService } from '../services/storageService';

export default function Home() {
  const [view, setView] = useState<View>('chat');
  const [users, setUsers] = useState<User[]>([]);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const loadInitialData = async () => {
      setIsLoading(true);
      await storageService.seedData();
      const loadedUsers = await storageService.getUsers();
      setUsers(loadedUsers);
      if (loadedUsers.length > 0) {
        // Get currentUser from cookie, fallback to first user
        const cookies = document.cookie.split(';').reduce((acc, cookie) => {
          const [key, value] = cookie.trim().split('=');
          acc[key] = value;
          return acc;
        }, {} as Record<string, string>);
        const lastUserId = cookies.currentUser || loadedUsers[0]._id;
        const user = loadedUsers.find(u => u._id === lastUserId) || loadedUsers[0];
        setCurrentUser(user);
      }
      setIsLoading(false);
    };
    loadInitialData();
  }, []);

  const handleUserChange = useCallback((userId: string) => {
    const user = users.find(u => u._id === userId);
    if (user) {
      setCurrentUser(user);
      // Store currentUser in cookie (expires in 1 year)
      const expires = new Date();
      expires.setFullYear(expires.getFullYear() + 1);
      document.cookie = `currentUser=${userId}; expires=${expires.toUTCString()}; path=/`;
    }
  }, [users]);
  
  if (isLoading || !currentUser) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-gray-900 text-white">
        <Loader2 className="w-12 h-12 mb-4 animate-spin" />
        <p>Loading Application...</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen font-sans bg-gray-900 text-gray-100">
      <header className="flex items-center justify-between p-4 bg-gray-800 border-b border-gray-700 shadow-md">
        <div className="flex items-center space-x-4">
          <h1 className="text-xl font-bold text-cyan-400">Local AI Chat</h1>
          <nav className="flex items-center space-x-2">
            <button
              onClick={() => setView('chat')}
              className={`px-3 py-2 text-sm font-medium rounded-md flex items-center gap-2 ${view === 'chat' ? 'bg-cyan-500 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}
            >
              <MessageCircle className="w-5 h-5" />
              Chat
            </button>
            <button
              onClick={() => setView('dashboard')}
              className={`px-3 py-2 text-sm font-medium rounded-md flex items-center gap-2 ${view === 'dashboard' ? 'bg-cyan-500 text-white' : 'text-gray-300 hover:bg-gray-700 hover:text-white'}`}
            >
             <LayoutDashboard className="w-5 h-5" />
              Dashboard
            </button>
          </nav>
        </div>
        <UserSwitcher users={users} currentUser={currentUser} onUserChange={handleUserChange} />
      </header>
      <main className="flex-1 overflow-hidden">
        {view === 'chat' ? <ChatView user={currentUser} /> : <DashboardView />}
      </main>
    </div>
  );
}

