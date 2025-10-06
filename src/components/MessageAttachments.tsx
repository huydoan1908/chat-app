import { MessageAttachment } from '@/types';
import { FileIcon, Download, X } from 'lucide-react';
import Image from 'next/image';

interface MessageAttachmentsProps {
  attachments: MessageAttachment[];
  onRemove?: (attachmentId: string) => void;
  showRemove?: boolean;
}

export default function MessageAttachments({
  attachments,
  onRemove,
  showRemove = false,
}: MessageAttachmentsProps) {
  const isImage = (type: string) => type.startsWith('image/');

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  if (!attachments.length) return null;

  return (
    <div className="mt-2 space-y-2">
      {attachments.map((attachment) => (
        <div key={attachment.id} className="relative">
          {isImage(attachment.type) ? (
            <div className="relative inline-block">
              <Image
                src={attachment.url}
                alt={attachment.name}
                width={200}
                height={200}
                className="rounded-lg max-w-xs max-h-64 object-cover"
              />
              {showRemove && (
                <button
                  onClick={() => onRemove?.(attachment.id)}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg max-w-xs">
              <FileIcon className="w-8 h-8 text-gray-400" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {attachment.name}
                </p>
                <p className="text-xs text-gray-500">
                  {formatFileSize(attachment.size)}
                </p>
              </div>
              <div className="flex gap-1">
                <a
                  href={attachment.url}
                  download={attachment.name}
                  className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <Download className="w-4 h-4" />
                </a>
                {showRemove && (
                  <button
                    onClick={() => onRemove?.(attachment.id)}
                    className="p-1 text-gray-400 hover:text-red-600 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}