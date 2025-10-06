'use client';

import { createContext, useContext, useReducer, ReactNode } from 'react';
import { ChatState, ChatContextType, Message, MessageAttachment, User } from '@/types';

// Mock current user
const mockCurrentUser: User = {
  id: '1',
  name: 'User A',
  isOnline: true,
};

// Mock other user
const mockUser: User = {
  id: '2',
  name: 'User B',
  isOnline: true,
};

// Initial messages to match the UI reference
const initialMessages: Message[] = [
  {
    id: '1',
    content: 'Hey! Are you here?',
    senderId: '2',
    timestamp: new Date('2025-10-05T23:37:00'),
  },
  {
    id: '2',
    content: 'Great work on the assets! Love it and see more thing...',
    senderId: '2',
    timestamp: new Date('2025-10-05T09:56:00'),
    reactions: [
      {
        id: 'r1',
        emoji: '👍',
        count: 1,
        userIds: ['2'],
      },
    ],
  },
];

const initialState: ChatState = {
  messages: initialMessages,
  currentUser: mockCurrentUser,
  users: [mockCurrentUser, mockUser],
  draftMessage: '',
  attachments: [],
};

type ChatAction =
  | { type: 'SEND_MESSAGE'; payload: { content: string; attachments?: MessageAttachment[] } }
  | { type: 'ADD_REACTION'; payload: { messageId: string; emoji: string; userId: string } }
  | { type: 'REMOVE_REACTION'; payload: { messageId: string; emoji: string; userId: string } }
  | { type: 'SET_DRAFT_MESSAGE'; payload: string }
  | { type: 'ADD_ATTACHMENT'; payload: MessageAttachment }
  | { type: 'REMOVE_ATTACHMENT'; payload: string }
  | { type: 'CLEAR_ATTACHMENTS' };

function chatReducer(state: ChatState, action: ChatAction): ChatState {
  switch (action.type) {
    case 'SEND_MESSAGE': {
      const newMessage: Message = {
        id: Date.now().toString(),
        content: action.payload.content,
        senderId: state.currentUser.id,
        timestamp: new Date(),
        attachments: action.payload.attachments?.length ? action.payload.attachments : undefined,
      };

      return {
        ...state,
        messages: [...state.messages, newMessage],
        draftMessage: '',
        attachments: [],
      };
    }

    case 'ADD_REACTION': {
      return {
        ...state,
        messages: state.messages.map(message => {
          if (message.id === action.payload.messageId) {
            const reactions = message.reactions || [];
            const existingReaction = reactions.find(r => r.emoji === action.payload.emoji);
            if (existingReaction) {
              // Add user to existing reaction
              if (!existingReaction.userIds.includes(action.payload.userId)) {
                existingReaction.userIds.push(action.payload.userId);
                existingReaction.count++;
              }
            } else {
              // Create new reaction
              reactions.push({
                id: Date.now().toString(),
                emoji: action.payload.emoji,
                count: 1,
                userIds: [action.payload.userId],
              });
            }

            return { ...message, reactions };
          }
          return message;
        }),
      };
    }

    case 'REMOVE_REACTION': {
      return {
        ...state,
        messages: state.messages.map(message => {
          if (message.id === action.payload.messageId) {
            const reactions = message.reactions?.map(reaction => {
              if (reaction.emoji === action.payload.emoji) {
                const userIds = reaction.userIds.filter(id => id !== action.payload.userId);
                return {
                  ...reaction,
                  userIds,
                  count: userIds.length,
                };
              }
              return reaction;
            }).filter(reaction => reaction.count > 0);

            return { ...message, reactions: reactions?.length ? reactions : undefined };
          }
          return message;
        }),
      };
    }

    case 'SET_DRAFT_MESSAGE':
      return { ...state, draftMessage: action.payload };

    case 'ADD_ATTACHMENT':
      return { ...state, attachments: [...state.attachments, action.payload] };

    case 'REMOVE_ATTACHMENT':
      return {
        ...state,
        attachments: state.attachments.filter(att => att.id !== action.payload),
      };

    case 'CLEAR_ATTACHMENTS':
      return { ...state, attachments: [] };

    default:
      return state;
  }
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(chatReducer, initialState);

  const sendMessage = (content: string, attachments?: MessageAttachment[]) => {
    if (content.trim() || attachments?.length) {
      dispatch({ type: 'SEND_MESSAGE', payload: { content: content.trim(), attachments } });
    }
  };

  const addReaction = (messageId: string, emoji: string) => {
    dispatch({ type: 'ADD_REACTION', payload: { messageId, emoji, userId: state.currentUser.id } });
  };

  const removeReaction = (messageId: string, emoji: string) => {
    dispatch({ type: 'REMOVE_REACTION', payload: { messageId, emoji, userId: state.currentUser.id } });
  };

  const setDraftMessage = (message: string) => {
    dispatch({ type: 'SET_DRAFT_MESSAGE', payload: message });
  };

  const addAttachment = (attachment: MessageAttachment) => {
    dispatch({ type: 'ADD_ATTACHMENT', payload: attachment });
  };

  const removeAttachment = (attachmentId: string) => {
    dispatch({ type: 'REMOVE_ATTACHMENT', payload: attachmentId });
  };

  const clearAttachments = () => {
    dispatch({ type: 'CLEAR_ATTACHMENTS' });
  };

  const value: ChatContextType = {
    ...state,
    sendMessage,
    addReaction,
    removeReaction,
    setDraftMessage,
    addAttachment,
    removeAttachment,
    clearAttachments,
  };

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat() {
  const context = useContext(ChatContext);
  if (context === undefined) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}