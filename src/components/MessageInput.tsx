'use client';

import { useState, useRef, KeyboardEvent, useCallback } from 'react';
import { 
  Bold, 
  Italic, 
  Code, 
  Link, 
  Paperclip, 
  Send, 
  Smile 
} from 'lucide-react';
import { clsx } from 'clsx';
import { useChat } from '@/context/ChatContext';
import MessageAttachments from './MessageAttachments';
import EmojiPicker from './EmojiPicker';

export default function MessageInput() {
  const {
    draftMessage,
    setDraftMessage,
    sendMessage,
    attachments,
    addAttachment,
    removeAttachment,
  } = useChat();

  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const insertFormatting = useCallback((format: string, wrapper = true) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = draftMessage.substring(start, end);
    
    let newText = '';
    let cursorOffset = 0;

    switch (format) {
      case 'bold':
        newText = wrapper ? `**${selectedText}**` : `**${selectedText}`;
        cursorOffset = selectedText ? 2 : 2;
        break;
      case 'italic':
        newText = wrapper ? `*${selectedText}*` : `*${selectedText}`;
        cursorOffset = selectedText ? 1 : 1;
        break;
      case 'code':
        if (selectedText.includes('\n')) {
          newText = `\`\`\`\n${selectedText}\n\`\`\``;
          cursorOffset = selectedText ? 4 : 4;
        } else {
          newText = `\`${selectedText}\``;
          cursorOffset = selectedText ? 1 : 1;
        }
        break;
      case 'link':
        newText = `[${selectedText || 'link text'}](url)`;
        cursorOffset = selectedText ? -4 : -4;
        break;
    }

    const newDraftMessage = 
      draftMessage.substring(0, start) + 
      newText + 
      draftMessage.substring(end);

    setDraftMessage(newDraftMessage);

    // Set cursor position
    setTimeout(() => {
      if (textarea) {
        const newPosition = start + newText.length + cursorOffset;
        textarea.selectionStart = newPosition;
        textarea.selectionEnd = newPosition;
        textarea.focus();
      }
    }, 0);
  }, [draftMessage, setDraftMessage]);

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    // Handle keyboard shortcuts
    if (e.ctrlKey || e.metaKey) {
      switch (e.key) {
        case 'b':
          e.preventDefault();
          insertFormatting('bold');
          break;
        case 'i':
          e.preventDefault();
          insertFormatting('italic');
          break;
        case 'k':
          e.preventDefault();
          insertFormatting('link');
          break;
        case 'Enter':
          e.preventDefault();
          handleSend();
          break;
      }
    } else if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    Array.from(files).forEach((file) => {
      const attachment = {
        id: Date.now().toString() + Math.random(),
        name: file.name,
        size: file.size,
        type: file.type,
        url: URL.createObjectURL(file),
      };
      addAttachment(attachment);
    });

    // Clear the input
    e.target.value = '';
  };

  const handlePaste = async (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (const item of Array.from(items)) {
      if (item.type.startsWith('image/')) {
        e.preventDefault();
        const file = item.getAsFile();
        if (file) {
          const attachment = {
            id: Date.now().toString() + Math.random(),
            name: `pasted-image-${Date.now()}.${file.type.split('/')[1]}`,
            size: file.size,
            type: file.type,
            url: URL.createObjectURL(file),
          };
          addAttachment(attachment);
        }
      }
    }
  };

  const handleSend = () => {
    if (!draftMessage.trim() && !attachments.length) return;

    sendMessage(draftMessage, attachments);
  };

  const adjustTextareaHeight = () => {
    const textarea = textareaRef.current;
    if (textarea) {
      textarea.style.height = 'auto';
      textarea.style.height = `${Math.min(textarea.scrollHeight, 120)}px`;
    }
  };

  return (
    <div className="border-t border-gray-200 bg-white p-3 sm:p-4">
      {/* Attachments Preview */}
      {attachments.length > 0 && (
        <div className="mb-3">
          <MessageAttachments
            attachments={attachments}
            onRemove={removeAttachment}
            showRemove={true}
          />
        </div>
      )}



      {/* Formatting Toolbar */}
      <div className="flex items-center gap-1 mb-3 pb-3 border-b border-gray-100">
        <div className="flex items-center gap-1 min-w-max">
          <button
            onClick={() => insertFormatting('bold')}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors touch-manipulation"
            title="Bold (Ctrl+B)"
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            onClick={() => insertFormatting('italic')}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors touch-manipulation"
            title="Italic (Ctrl+I)"
          >
            <Italic className="w-4 h-4" />
          </button>
          <button
            onClick={() => insertFormatting('code')}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors touch-manipulation"
            title="Code"
          >
            <Code className="w-4 h-4" />
          </button>
          <button
            onClick={() => insertFormatting('link')}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors touch-manipulation"
            title="Link (Ctrl+K)"
          >
            <Link className="w-4 h-4" />
          </button>
        </div>
        
        <div className="ml-auto flex items-center gap-1 min-w-max">
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors touch-manipulation"
            title="Attach file"
          >
            <Paperclip className="w-4 h-4" />
          </button>
          <div className="relative">
            <button
              onClick={() => setShowEmojiPicker(!showEmojiPicker)}
              className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded transition-colors touch-manipulation"
              title="Add emoji"
            >
              <Smile className="w-4 h-4" />
            </button>
            
            {showEmojiPicker && (
              <EmojiPicker
                onEmojiSelect={(emoji) => {
                  setDraftMessage(draftMessage + emoji);
                  setShowEmojiPicker(false);
                }}
                onClose={() => setShowEmojiPicker(false)}
                className="bottom-full mb-2 right-0"
              />
            )}
          </div>
        </div>
      </div>

      {/* Message Input */}
      <div className="flex items-end gap-2 sm:gap-3">
        <div className="flex-1 relative">
          <textarea
            ref={textareaRef}
            value={draftMessage}
            onChange={(e) => {
              setDraftMessage(e.target.value);
              adjustTextareaHeight();
            }}
            onKeyDown={handleKeyDown}
            onPaste={handlePaste}
            placeholder="Type your message here"
            rows={1}
            className="w-full resize-none border border-gray-300 rounded-2xl px-3 sm:px-4 py-2 sm:py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-base"
            style={{ minHeight: '40px', maxHeight: '120px' }}
          />
        </div>
        
        <button
          onClick={handleSend}
          disabled={!draftMessage.trim() && !attachments.length}
          className={clsx(
            'p-2 sm:p-3 rounded-full transition-all duration-200 flex items-center justify-center touch-manipulation',
            (!draftMessage.trim() && !attachments.length)
              ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
              : 'bg-blue-500 text-white hover:bg-blue-600 active:scale-95 shadow-lg'
          )}
          title="Send message (Ctrl+Enter)"
        >
          <Send className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        onChange={handleFileSelect}
        className="hidden"
        accept="image/*,.pdf,.doc,.docx,.txt"
      />
    </div>
  );
}