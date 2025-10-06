import { clsx } from 'clsx';
import Image from 'next/image';
import { User } from '@/types';

interface UserAvatarProps {
  user: User;
  size?: 'sm' | 'md' | 'lg';
  showOnlineStatus?: boolean;
}

export default function UserAvatar({ 
  user, 
  size = 'md', 
  showOnlineStatus = false 
}: UserAvatarProps) {
  const sizeClasses = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  };

  return (
    <div className="relative inline-block">
      <div
        className={clsx(
          'rounded-full overflow-hidden flex items-center justify-center bg-gray-300',
          sizeClasses[size]
        )}
      >
        {user.avatar ? (
          <Image
            src={user.avatar}
            alt={user.name}
            width={40}
            height={40}
            className="w-full h-full object-cover"
          />
        ) : (
          <span className="text-gray-600 font-medium text-sm">
            {user.name.charAt(0).toUpperCase()}
          </span>
        )}
      </div>
      {showOnlineStatus && user.isOnline && (
        <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full" />
      )}
    </div>
  );
}