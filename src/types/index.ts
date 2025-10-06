export interface User {
  id: string;
  name: string;
  avatar?: string;
  isOnline?: boolean;
}

export interface MessageAttachment {
  id: string;
  name: string;
  size: number;
  type: string;
  url: string;
  preview?: string;
}

export interface MessageReaction {
  id: string;
  emoji: string;
  count: number;
  userIds: string[];
}

export interface Message {
  id: string;
  content: string;
  senderId: string;
  timestamp: Date;
  attachments?: MessageAttachment[];
  reactions?: MessageReaction[];
}

export interface ChatState {
  messages: Message[];
  currentUser: User;
  users: User[];
  draftMessage: string;
  attachments: MessageAttachment[];
}

export interface ChatContextType extends ChatState {
  sendMessage: (content: string, attachments?: MessageAttachment[]) => void;
  addReaction: (messageId: string, emoji: string) => void;
  removeReaction: (messageId: string, emoji: string) => void;
  setDraftMessage: (message: string) => void;
  addAttachment: (attachment: MessageAttachment) => void;
  removeAttachment: (attachmentId: string) => void;
  clearAttachments: () => void;
}