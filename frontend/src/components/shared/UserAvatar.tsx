import React, { useState, useEffect } from 'react';
import apiService from '../../services/apiService';

interface UserAvatarProps {
  user: {
    firstName: string;
    lastName: string;
  };
  size?: 'small' | 'medium' | 'large';
  className?: string;
  style?: React.CSSProperties;
}

export const UserAvatar: React.FC<UserAvatarProps> = ({ 
  user, 
  size = 'medium', 
  className = '',
  style = {}
}) => {
  const [profilePicture, setProfilePicture] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfilePicture();
  }, []);

  const loadProfilePicture = async () => {
    try {
      const response = await apiService.getUserProfilePicture();
      if (response.success && response.profilePicture) {
        setProfilePicture(response.profilePicture);
      }
    } catch (error) {
      console.error('Failed to load profile picture:', error);
    } finally {
      setLoading(false);
    }
  };

  const getSizeStyles = () => {
    switch (size) {
      case 'small':
        return {
          width: '2rem',
          height: '2rem',
          fontSize: '0.875rem'
        };
      case 'large':
        return {
          width: '5rem',
          height: '5rem',
          fontSize: '1.875rem'
        };
      default: // medium
        return {
          width: '2.5rem',
          height: '2.5rem',
          fontSize: '1rem'
        };
    }
  };

  const baseStyle = {
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: '500',
    overflow: 'hidden',
    ...getSizeStyles(),
    ...style
  };

  if (loading) {
    return (
      <>
        <style>
          {`
            @keyframes spin {
              from { transform: rotate(0deg); }
              to { transform: rotate(360deg); }
            }
          `}
        </style>
        <div 
          className={className}
          style={{
            ...baseStyle,
            background: '#f3f4f6',
            color: '#9ca3af'
          }}
        >
          <div style={{
            width: '60%',
            height: '60%',
            border: '2px solid #e5e7eb',
            borderTop: '2px solid #9ca3af',
            borderRadius: '50%',
            animation: 'spin 1s linear infinite'
          }}></div>
        </div>
      </>
    );
  }

  if (profilePicture) {
    return (
      <div 
        className={className}
        style={baseStyle}
      >
        <img
          src={profilePicture}
          alt={`${user.firstName} ${user.lastName}`}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            borderRadius: '50%'
          }}
          onError={() => {
            setProfilePicture(null);
          }}
        />
      </div>
    );
  }

  // Fallback to initials
  return (
    <div 
      className={className}
      style={{
        ...baseStyle,
        background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
        color: 'white'
      }}
    >
      {user.firstName?.[0]}{user.lastName?.[0]}
    </div>
  );
};