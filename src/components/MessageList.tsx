'use client';

import { useEffect, useRef } from 'react';
import { useChat } from '@/context/ChatContext';
import MessageBubble from './MessageBubble';

export default function MessageList() {
  const { messages, users, currentUser } = useChat();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getUserById = (userId: string) => {
    return users.find(user => user.id === userId) || currentUser;
  };

  return (
    <div className="flex-1 overflow-y-auto px-3 sm:px-4 py-4 sm:py-6 space-y-3 sm:space-y-4 overscroll-behavior-contain">
      {messages.map((message) => {
        const user = getUserById(message.senderId);
        const isCurrentUser = message.senderId === currentUser.id;

        return (
          <MessageBubble
            key={message.id}
            message={message}
            user={user}
            isCurrentUser={isCurrentUser}
          />
        );
      })}
      <div ref={messagesEndRef} />
    </div>
  );
}