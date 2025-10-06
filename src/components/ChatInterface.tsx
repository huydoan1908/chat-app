'use client';

import { useChat } from '@/context/ChatContext';
import MessageList from './MessageList';
import MessageInput from './MessageInput';
import UserAvatar from './UserAvatar';
import { MoreVertical, Phone, Video } from 'lucide-react';

export default function ChatInterface() {
  const { users, currentUser } = useChat();
  
  // Get the other user (not current user)
  const chatUser = users.find(user => user.id !== currentUser.id) || users[0];

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Chat Header */}
      <div className="flex items-center justify-between p-3 sm:p-4 bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center gap-2 sm:gap-3">
          <UserAvatar user={chatUser} size="md" showOnlineStatus />
          <div className="min-w-0 flex-1">
            <h2 className="font-semibold text-gray-900 text-sm sm:text-base truncate">
              {chatUser.name}
            </h2>
            <p className="text-xs sm:text-sm text-gray-500">
              {chatUser.isOnline ? 'Online' : 'Offline'}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-1">
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors touch-manipulation">
            <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors touch-manipulation">
            <Video className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-colors touch-manipulation">
            <MoreVertical className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>
      </div>

      {/* Messages Area */}
      <MessageList />

      {/* Message Input */}
      <MessageInput />
    </div>
  );
}