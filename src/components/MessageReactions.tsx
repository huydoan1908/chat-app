import { clsx } from 'clsx';
import { Heart, ThumbsUp, Smile } from 'lucide-react';
import { MessageReaction } from '@/types';

interface MessageReactionsProps {
  reactions?: MessageReaction[];
  onAddReaction?: (emoji: string) => void;
  onRemoveReaction?: (emoji: string) => void;
  currentUserId: string;
}

const emojiMap = {
  '👍': ThumbsUp,
  '❤️': Heart,
  '😊': Smile,
};

export default function MessageReactions({
  reactions,
  onAddReaction,
  onRemoveReaction,
  currentUserId,
}: MessageReactionsProps) {
  if (!reactions?.length) return null;

  const handleReactionClick = (emoji: string, userIds: string[]) => {
    const hasReacted = userIds.includes(currentUserId);
    if (hasReacted) {
      onRemoveReaction?.(emoji);
    } else {
      onAddReaction?.(emoji);
    }
  };

  return (
    <div className="flex gap-1 mt-1">
      {reactions.map((reaction) => {
        const hasReacted = reaction.userIds.includes(currentUserId);
        const IconComponent = emojiMap[reaction.emoji as keyof typeof emojiMap];

        return (
          <button
            key={reaction.id}
            onClick={() => handleReactionClick(reaction.emoji, reaction.userIds)}
            className={clsx(
              'flex items-center gap-1 px-2 py-1 rounded-full text-xs transition-colors',
              hasReacted
                ? 'bg-blue-100 text-blue-600 hover:bg-blue-200'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            )}
          >
            {IconComponent ? (
              <IconComponent className="w-3 h-3" />
            ) : (
              <span>{reaction.emoji}</span>
            )}
            <span>{reaction.count}</span>
          </button>
        );
      })}
    </div>
  );
}