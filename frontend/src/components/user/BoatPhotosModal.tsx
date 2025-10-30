import React, { useState, useEffect, useCallback } from 'react';
import apiService from '../../services/apiService';

interface BoatPhotosModalProps {
  onClose: () => void;
  boatId: string;
  onPhotoSelect?: (photoUrl: string) => void;
}

interface BoatPhoto {
  _id: string;
  filename: string;
  originalName: string;
  mimetype: string;
  size: number;
  uploadDate: string;
}

export const BoatPhotosModal: React.FC<BoatPhotosModalProps> = ({ 
  onClose, 
  boatId, 
  onPhotoSelect 
}) => {
  const [photos, setPhotos] = useState<BoatPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  const loadBoatPhotos = useCallback(async () => {
    try {
      const response = await apiService.getBoat(boatId);
      if (response.success && response.data.photos) {
        setPhotos(response.data.photos);
      }
    } catch (error) {
      console.error('Failed to load boat photos:', error);
    } finally {
      setLoading(false);
    }
  }, [boatId]);

  useEffect(() => {
    loadBoatPhotos();
  }, [loadBoatPhotos]);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const handlePhotoSelect = (photo: BoatPhoto) => {
    const photoUrl = apiService.getFileUrl(photo.filename, 'photos');
    setSelectedPhoto(photoUrl);
    if (onPhotoSelect) {
      onPhotoSelect(photoUrl);
    }
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      onClick={handleOverlayClick}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
        backdropFilter: 'blur(4px)'
      }}
    >
      <div
        style={{
          background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.95) 0%, rgba(248, 250, 252, 0.95) 100%)',
          borderRadius: '1.5rem',
          padding: '2rem',
          maxWidth: '90vw',
          maxHeight: '90vh',
          width: '800px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(20px)',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.4)',
          overflowY: 'auto'
        }}
      >
        {/* Header */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '2rem',
          paddingBottom: '1rem',
          borderBottom: '2px solid rgba(226, 232, 240, 0.8)'
        }}>
          <div>
            <h2 style={{
              fontSize: '1.875rem',
              fontWeight: '700',
              color: '#1f2937',
              margin: 0,
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <span style={{ fontSize: '2rem' }}>📸</span>
              Boat Photos
            </h2>
            <p style={{
              color: '#6b7280',
              fontSize: '1rem',
              margin: '0.5rem 0 0 0'
            }}>
              {onPhotoSelect ? 'Select a photo to use as your profile picture' : 'View your boat photos'}
            </p>
          </div>
          
          <button
            onClick={onClose}
            style={{
              padding: '0.75rem',
              background: 'rgba(239, 68, 68, 0.1)',
              border: 'none',
              borderRadius: '0.75rem',
              cursor: 'pointer',
              color: '#dc2626',
              fontSize: '1.125rem',
              transition: 'all 0.3s ease'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)';
              e.currentTarget.style.transform = 'scale(1.1)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            ✕
          </button>
        </div>

        {/* Content */}
        {loading ? (
          <div style={{
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minHeight: '200px',
            flexDirection: 'column',
            gap: '1rem'
          }}>
            <div style={{
              width: '3rem',
              height: '3rem',
              border: '3px solid #e5e7eb',
              borderTop: '3px solid #3b82f6',
              borderRadius: '50%',
              animation: 'spin 1s linear infinite'
            }}></div>
            <p style={{ color: '#6b7280', fontSize: '1rem' }}>Loading photos...</p>
          </div>
        ) : photos.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '3rem',
            color: '#6b7280'
          }}>
            <div style={{
              fontSize: '4rem',
              marginBottom: '1rem'
            }}>📸</div>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: '600',
              color: '#374151',
              marginBottom: '0.5rem'
            }}>
              No Photos Yet
            </h3>
            <p style={{
              fontSize: '1rem',
              margin: 0,
              lineHeight: '1.6'
            }}>
              Upload some boat photos through the Boat Management section to see them here.
            </p>
          </div>
        ) : (
          <>
            {/* Photo Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
              gap: '1.5rem',
              marginBottom: onPhotoSelect ? '2rem' : '0'
            }}>
              {photos.map((photo) => {
                const photoUrl = apiService.getFileUrl(photo.filename, 'photos');
                const isSelected = selectedPhoto === photoUrl;
                
                return (
                  <div
                    key={photo._id}
                    onClick={() => handlePhotoSelect(photo)}
                    style={{
                      position: 'relative',
                      borderRadius: '1rem',
                      overflow: 'hidden',
                      border: isSelected ? '3px solid #3b82f6' : '2px solid #e5e7eb',
                      cursor: onPhotoSelect ? 'pointer' : 'default',
                      transition: 'all 0.3s ease',
                      background: 'white',
                      boxShadow: isSelected ? '0 10px 25px -5px rgba(59, 130, 246, 0.4)' : '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                    }}
                    onMouseEnter={(e) => {
                      if (onPhotoSelect) {
                        e.currentTarget.style.transform = 'translateY(-4px)';
                        e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.2)';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (onPhotoSelect) {
                        e.currentTarget.style.transform = 'translateY(0)';
                        e.currentTarget.style.boxShadow = isSelected ? '0 10px 25px -5px rgba(59, 130, 246, 0.4)' : '0 4px 6px -1px rgba(0, 0, 0, 0.1)';
                      }
                    }}
                  >
                    {/* Selection indicator */}
                    {isSelected && onPhotoSelect && (
                      <div style={{
                        position: 'absolute',
                        top: '0.75rem',
                        right: '0.75rem',
                        width: '2rem',
                        height: '2rem',
                        background: '#3b82f6',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: 'white',
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        zIndex: 10,
                        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                      }}>
                        ✓
                      </div>
                    )}

                    <img
                      src={photoUrl}
                      alt={photo.originalName}
                      style={{
                        width: '100%',
                        height: '200px',
                        objectFit: 'cover'
                      }}
                      onError={(e) => {
                        // Show a placeholder for failed images
                        e.currentTarget.style.backgroundColor = '#f3f4f6';
                        e.currentTarget.style.display = 'flex';
                        e.currentTarget.style.alignItems = 'center';
                        e.currentTarget.style.justifyContent = 'center';
                        e.currentTarget.style.fontSize = '3rem';
                        e.currentTarget.alt = '🖼️';
                      }}
                    />
                    
                    <div style={{
                      padding: '1rem'
                    }}>
                      <h4 style={{
                        fontSize: '0.875rem',
                        fontWeight: '600',
                        color: '#374151',
                        margin: '0 0 0.5rem 0',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap'
                      }}>
                        {photo.originalName}
                      </h4>
                      

                      
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        fontSize: '0.75rem',
                        color: '#6b7280'
                      }}>
                        <span>{formatFileSize(photo.size)}</span>
                        <span>
                          {new Date(photo.uploadDate).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Action buttons for photo selection */}
            {onPhotoSelect && (
              <div style={{
                display: 'flex',
                gap: '1rem',
                justifyContent: 'flex-end',
                paddingTop: '1.5rem',
                borderTop: '1px solid #e5e7eb'
              }}>
                <button
                  onClick={onClose}
                  style={{
                    padding: '0.75rem 1.5rem',
                    background: 'transparent',
                    border: '2px solid #d1d5db',
                    borderRadius: '0.75rem',
                    color: '#374151',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = '#9ca3af';
                    e.currentTarget.style.background = '#f9fafb';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = '#d1d5db';
                    e.currentTarget.style.background = 'transparent';
                  }}
                >
                  Cancel
                </button>
                
                {selectedPhoto && (
                  <button
                    onClick={onClose}
                    style={{
                      padding: '0.75rem 1.5rem',
                      background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                      border: 'none',
                      borderRadius: '0.75rem',
                      color: 'white',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(59, 130, 246, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    Use as Profile Picture
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </div>

      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};