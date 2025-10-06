'use client';


import { clsx } from 'clsx';

interface EmojiPickerProps {
  onEmojiSelect: (emoji: string) => void;
  onClose: () => void;
  className?: string;
}

const commonEmojis = [
  '👍', '👎', '❤️', '😊', '😂', '😍', '😮', '😢', 
  '😡', '👏', '🔥', '💯', '🎉', '✅', '❌', '🤔'
];

export default function EmojiPicker({ onEmojiSelect, onClose, className }: EmojiPickerProps) {
  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40"
        onClick={onClose}
      />
      
      {/* Picker */}
      <div
        className={clsx(
          'absolute z-50 bg-white border border-gray-200 rounded-lg shadow-lg p-3 grid grid-cols-8 gap-2 max-w-xs w-max',
          className
        )}
      >
        {commonEmojis.map((emoji) => (
          <button
            key={emoji}
            onClick={() => {
              onEmojiSelect(emoji);
              onClose();
            }}
            className="w-8 h-8 flex items-center justify-center text-lg hover:bg-gray-100 rounded transition-colors"
          >
            {emoji}
          </button>
        ))}
      </div>
    </>
  );
}