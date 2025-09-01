import React from 'react';
import { User } from 'lucide-react';

const UserAvatar = ({ user, size = 'md', className = '' }) => {
  const getInitials = (user) => {
    if (user?.firstName && user?.lastName) {
      return `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();
    } else if (user?.firstName) {
      return user.firstName.charAt(0).toUpperCase();
    } else if (user?.email) {
      return user.email.charAt(0).toUpperCase();
    }
    return 'U';
  };

  const getSizeClasses = (size) => {
    switch (size) {
      case 'sm':
        return 'w-8 h-8 text-sm';
      case 'md':
        return 'w-10 h-10 text-base';
      case 'lg':
        return 'w-12 h-12 text-lg';
      case 'xl':
        return 'w-16 h-16 text-xl';
      default:
        return 'w-10 h-10 text-base';
    }
  };

  const sizeClasses = getSizeClasses(size);

  return (
    <div className={`bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-medium ${sizeClasses} ${className}`}>
      {user?.profilePicture ? (
        <img 
          src={user.profilePicture} 
          alt={`${user.firstName} ${user.lastName}`}
          className="w-full h-full rounded-full object-cover"
        />
      ) : (
        <span>{getInitials(user)}</span>
      )}
    </div>
  );
};

export default UserAvatar;
