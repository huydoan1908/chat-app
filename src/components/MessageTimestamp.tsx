import { format, isToday, isYesterday } from 'date-fns';

interface MessageTimestampProps {
  timestamp: Date;
  className?: string;
}

export default function MessageTimestamp({ timestamp, className }: MessageTimestampProps) {
  const formatTimestamp = (date: Date) => {
    if (isToday(date)) {
      return format(date, 'HH:mm');
    } else if (isYesterday(date)) {
      return `Yesterday ${format(date, 'HH:mm')}`;
    } else {
      return format(date, 'MMM d, HH:mm');
    }
  };

  return (
    <span className={`text-xs text-gray-500 ${className || ''}`}>
      {formatTimestamp(timestamp)}
    </span>
  );
}