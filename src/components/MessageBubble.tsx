import { useState } from 'react';
import { clsx } from 'clsx';
import { Heart, ThumbsUp, Smile } from 'lucide-react';
import { Message, User } from '@/types';
import { useChat } from '@/context/ChatContext';
import UserAvatar from './UserAvatar';
import MessageTimestamp from './MessageTimestamp';
import MessageReactions from './MessageReactions';
import MessageAttachments from './MessageAttachments';
import MarkdownRenderer from './MarkdownRenderer';
import EmojiPicker from './EmojiPicker';

interface MessageBubbleProps {
  message: Message;
  user: User;
  isCurrentUser: boolean;
}

export default function MessageBubble({ message, user, isCurrentUser }: MessageBubbleProps) {
  const { addReaction, removeReaction, currentUser } = useChat();
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  return (
    <div
      className={clsx(
        'group flex gap-3 mb-4 relative',
        isCurrentUser ? 'flex-row-reverse' : 'flex-row'
      )}
    >
      <UserAvatar user={user} size="md" />
      
      <div className={clsx('flex flex-col', isCurrentUser ? 'items-end' : 'items-start')}>
        <div
          className={clsx(
            'max-w-[280px] sm:max-w-xs lg:max-w-md px-3 sm:px-4 py-2 sm:py-3 rounded-2xl shadow-sm relative',
            isCurrentUser
              ? 'bg-blue-500 text-white rounded-br-md'
              : 'bg-white text-gray-900 rounded-bl-md border border-gray-200'
          )}
        >
          {message.content && (
            <MarkdownRenderer 
              content={message.content}
              isCurrentUser={isCurrentUser}
            />
          )}

          {message.attachments && (
            <MessageAttachments attachments={message.attachments} />
          )}

          {/* Quick reaction buttons - Hidden on mobile, shown on hover on desktop */}
          <div className={clsx(
            'absolute -top-2 gap-1 opacity-0 group-hover:opacity-100 transition-opacity hidden sm:flex',
            isCurrentUser ? '-left-16' : '-right-16'
          )}>
            <button
              onClick={() => addReaction(message.id, '👍')}
              className="w-7 h-7 bg-white border border-gray-200 text-gray-900 rounded-full flex items-center justify-center text-sm hover:bg-gray-50 shadow-sm touch-manipulation"
              title="Like"
            >
              <ThumbsUp className="w-3 h-3" />
            </button>
            <button
              onClick={() => addReaction(message.id, '❤️')}
              className="w-7 h-7 bg-white border border-gray-200 text-gray-900 rounded-full flex items-center justify-center text-sm hover:bg-gray-50 shadow-sm touch-manipulation"
              title="Love"
            >
              <Heart className="w-3 h-3" />
            </button>
            <div className="relative">
              <button
                onClick={() => setShowEmojiPicker(!showEmojiPicker)}
                className="w-7 h-7 bg-white border border-gray-200 text-gray-900 rounded-full flex items-center justify-center text-sm hover:bg-gray-50 shadow-sm touch-manipulation"
                title="More reactions"
              >
                <Smile className="w-3 h-3" />
              </button>
              
              {showEmojiPicker && (
                <EmojiPicker
                  onEmojiSelect={(emoji) => {
                    addReaction(message.id, emoji);
                    setShowEmojiPicker(false);
                  }}
                  onClose={() => setShowEmojiPicker(false)}
                  className={clsx(
                    'bottom-full mb-2',
                    isCurrentUser ? 'right-0' : 'left-0'
                  )}
                />
              )}
            </div>
          </div>
        </div>

        <div className={clsx('flex items-center gap-2 mt-1', isCurrentUser ? 'flex-row-reverse' : 'flex-row')}>
          <MessageTimestamp timestamp={message.timestamp} />
        </div>

        {message.reactions && (
          <div className={clsx('mt-1', isCurrentUser ? 'flex-row-reverse' : 'flex-row')}>
            <MessageReactions
              reactions={message.reactions}
              onAddReaction={(emoji) => addReaction(message.id, emoji)}
              onRemoveReaction={(emoji) => removeReaction(message.id, emoji)}
              currentUserId={currentUser.id}
            />
          </div>
        )}
      </div>
    </div>
  );
}