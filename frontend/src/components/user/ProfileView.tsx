import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { EditProfileModal } from './EditProfileModal';
import { ChangePasswordModal } from './ChangePasswordModal';
import { BoatManagementModal } from './BoatManagementModal';
import { BoatPhotosModal } from './BoatPhotosModal';
import { UserAvatar } from '../shared/UserAvatar';
import apiService from '../../services/apiService';


export const ProfileView: React.FC = () => {
  const { user } = useAuth();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showBoatModal, setShowBoatModal] = useState(false);
  const [showBoatPhotosModal, setShowBoatPhotosModal] = useState(false);
  const [activeTab, setActiveTab] = useState<'personal' | 'boat' | 'documents'>('personal');
  const [boatData, setBoatData] = useState<any>(null);
  const [loadingBoat, setLoadingBoat] = useState(false);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const loadBoatData = async () => {
    setLoadingBoat(true);
    try {
      const response = await apiService.getUserBoats();
      if (response.success && response.data.length > 0) {
        setBoatData(response.data[0]); // Get the first boat
      } else {
        setBoatData(null);
      }
    } catch (error) {
      console.error('Failed to load boat data:', error);
      setBoatData(null);
    } finally {
      setLoadingBoat(false);
    }
  };

  // Load boat data when component mounts - must be before conditional return
  useEffect(() => {
    loadBoatData();
  }, []);

  if (!user) {
    return (
      <div style={{ 
        maxWidth: '80rem', 
        margin: '0 auto', 
        padding: '2rem',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '20rem'
      }}>
        <div style={{
          textAlign: 'center',
          background: 'rgba(255, 255, 255, 0.9)',
          backdropFilter: 'blur(10px)',
          borderRadius: '1rem',
          padding: '3rem',
          border: '1px solid rgba(255, 255, 255, 0.2)'
        }}>
          <p style={{ color: '#6b7280', fontSize: '1.125rem' }}>Unable to load profile information.</p>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'personal' as const, name: 'Personal Info', icon: '👤' },
    { id: 'boat' as const, name: 'Boat Details', icon: '🛥️' },
    { id: 'documents' as const, name: 'Documents', icon: '📋' }
  ];

  return (
    <>
      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
      <div style={{ 
        maxWidth: '80rem', 
        margin: '0 auto', 
        padding: '2rem',
        minHeight: '100vh'
      }}>
      {/* Modern Header */}
      <div style={{
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        borderRadius: '1.5rem',
        padding: '2.5rem',
        marginBottom: '2rem',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Background Pattern */}
        <div style={{
          position: 'absolute',
          top: '-50%',
          right: '-20%',
          width: '40%',
          height: '200%',
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '50%',
          transform: 'rotate(15deg)'
        }}></div>
        
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '1rem' }}>
            {/* Profile Avatar */}
            <div style={{ position: 'relative' }}>
              <UserAvatar 
                user={user} 
                size="large" 
                style={{
                  border: '3px solid rgba(255, 255, 255, 0.3)',
                  backdropFilter: 'blur(10px)'
                }}
              />
              
              {/* Change Profile Picture Button */}
              {boatData && boatData.photos && boatData.photos.length > 0 && (
                <button
                  onClick={() => setShowBoatPhotosModal(true)}
                  style={{
                    position: 'absolute',
                    bottom: '0',
                    right: '0',
                    width: '1.5rem',
                    height: '1.5rem',
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                    border: '2px solid white',
                    color: 'white',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'scale(1.1)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'scale(1)';
                  }}
                  title="Change profile picture"
                >
                  📸
                </button>
              )}
            </div>
            
            <div>
              <h1 style={{
                fontSize: '2.5rem',
                fontWeight: '700',
                margin: 0,
                textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
              }}>
                {user.firstName} {user.lastName}
              </h1>
              <p style={{
                fontSize: '1.125rem',
                margin: 0,
                opacity: 0.9
              }}>
                {user.email}
              </p>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span style={{
              padding: '0.5rem 1rem',
              background: 'rgba(255, 255, 255, 0.2)',
              borderRadius: '0.75rem',
              fontSize: '0.875rem',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              {user.role}
            </span>
            <span style={{
              padding: '0.5rem 1rem',
              background: user.isActive ? 'rgba(16, 185, 129, 0.8)' : 'rgba(239, 68, 68, 0.8)',
              borderRadius: '0.75rem',
              fontSize: '0.875rem',
              fontWeight: '600'
            }}>
              {user.isActive ? 'Active' : 'Inactive'}
            </span>
            <span style={{
              fontSize: '0.875rem',
              opacity: 0.8
            }}>
              Member since {formatDate(user.createdAt)}
            </span>
          </div>
        </div>
      </div>

      {/* Modern Tab Navigation */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(10px)',
        borderRadius: '1rem',
        padding: '0.5rem',
        marginBottom: '2rem',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        display: 'flex',
        gap: '0.5rem'
      }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              flex: 1,
              padding: '0.75rem 1rem',
              borderRadius: '0.75rem',
              border: 'none',
              background: activeTab === tab.id 
                ? 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)' 
                : 'transparent',
              color: activeTab === tab.id ? 'white' : '#6b7280',
              fontSize: '0.875rem',
              fontWeight: '600',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem'
            }}
            onMouseEnter={(e) => {
              if (activeTab !== tab.id) {
                e.currentTarget.style.background = 'rgba(59, 130, 246, 0.1)';
                e.currentTarget.style.color = '#3b82f6';
              }
            }}
            onMouseLeave={(e) => {
              if (activeTab !== tab.id) {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#6b7280';
              }
            }}
          >
            <span style={{ fontSize: '1rem' }}>{tab.icon}</span>
            {tab.name}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.9)',
        backdropFilter: 'blur(10px)',
        borderRadius: '1.5rem',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        overflow: 'hidden'
      }}>
        {activeTab === 'personal' && (
          <div style={{ padding: '2rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '3rem', alignItems: 'start' }}>
              {/* Quick Actions */}
              <div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: '#1f2937',
                  marginBottom: '1.5rem'
                }}>
                  Quick Actions
                </h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <button
                    onClick={() => setShowEditModal(true)}
                    style={{
                      width: '100%',
                      padding: '0.875rem 1.5rem',
                      background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '0.75rem',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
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
                    <span>✏️</span>
                    Edit Personal Info
                  </button>
                  
                  <button
                    onClick={() => setShowPasswordModal(true)}
                    style={{
                      width: '100%',
                      padding: '0.875rem 1.5rem',
                      background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '0.75rem',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(99, 102, 241, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <span>🔐</span>
                    Change Password
                  </button>

                  <button
                    onClick={() => setShowBoatModal(true)}
                    style={{
                      width: '100%',
                      padding: '0.875rem 1.5rem',
                      background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '0.75rem',
                      fontSize: '0.875rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.5rem'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                      e.currentTarget.style.boxShadow = '0 10px 15px -3px rgba(16, 185, 129, 0.4)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)';
                      e.currentTarget.style.boxShadow = 'none';
                    }}
                  >
                    <span>🛥️</span>
                    Manage Boat Details
                  </button>
                </div>

                {/* Security Tips */}
                <div style={{
                  marginTop: '2rem',
                  padding: '1.5rem',
                  background: 'linear-gradient(135deg, #ddd6fe 0%, #c4b5fd 100%)',
                  borderRadius: '1rem',
                  border: '1px solid rgba(196, 181, 253, 0.3)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                    <span style={{ fontSize: '1.5rem' }}>🛡️</span>
                    <h4 style={{
                      fontSize: '1.125rem',
                      fontWeight: '600',
                      color: '#5b21b6',
                      margin: 0
                    }}>
                      Security Tips
                    </h4>
                  </div>
                  <ul style={{
                    listStyleType: 'disc',
                    paddingLeft: '1.25rem',
                    color: '#5b21b6',
                    fontSize: '0.875rem',
                    lineHeight: '1.5',
                    margin: 0
                  }}>
                    <li>Use a strong, unique password</li>
                    <li>Keep your contact info up to date</li>
                    <li>Review account activity regularly</li>
                    <li>Enable notifications for bookings</li>
                  </ul>
                </div>
              </div>

              {/* Personal Information Details */}
              <div>
                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: '700',
                  color: '#1f2937',
                  marginBottom: '1.5rem'
                }}>
                  Personal Information
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1.5rem' }}>
                  <div style={{
                    padding: '1.25rem',
                    background: 'rgba(248, 250, 252, 0.8)',
                    borderRadius: '0.75rem',
                    border: '1px solid rgba(226, 232, 240, 0.8)'
                  }}>
                    <label style={{
                      display: 'block',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      color: '#64748b',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      marginBottom: '0.5rem'
                    }}>
                      First Name
                    </label>
                    <p style={{
                      fontSize: '1rem',
                      fontWeight: '600',
                      color: '#1f2937',
                      margin: 0
                    }}>
                      {user.firstName}
                    </p>
                  </div>

                  <div style={{
                    padding: '1.25rem',
                    background: 'rgba(248, 250, 252, 0.8)',
                    borderRadius: '0.75rem',
                    border: '1px solid rgba(226, 232, 240, 0.8)'
                  }}>
                    <label style={{
                      display: 'block',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      color: '#64748b',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      marginBottom: '0.5rem'
                    }}>
                      Last Name
                    </label>
                    <p style={{
                      fontSize: '1rem',
                      fontWeight: '600',
                      color: '#1f2937',
                      margin: 0
                    }}>
                      {user.lastName}
                    </p>
                  </div>

                  <div style={{
                    padding: '1.25rem',
                    background: 'rgba(248, 250, 252, 0.8)',
                    borderRadius: '0.75rem',
                    border: '1px solid rgba(226, 232, 240, 0.8)'
                  }}>
                    <label style={{
                      display: 'block',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      color: '#64748b',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      marginBottom: '0.5rem'
                    }}>
                      Email Address
                    </label>
                    <p style={{
                      fontSize: '1rem',
                      fontWeight: '600',
                      color: '#1f2937',
                      margin: 0
                    }}>
                      {user.email}
                    </p>
                  </div>

                  <div style={{
                    padding: '1.25rem',
                    background: 'rgba(248, 250, 252, 0.8)',
                    borderRadius: '0.75rem',
                    border: '1px solid rgba(226, 232, 240, 0.8)'
                  }}>
                    <label style={{
                      display: 'block',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      color: '#64748b',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      marginBottom: '0.5rem'
                    }}>
                      Phone Number
                    </label>
                    <p style={{
                      fontSize: '1rem',
                      fontWeight: '600',
                      color: user.phone ? '#1f2937' : '#9ca3af',
                      margin: 0
                    }}>
                      {user.phone || 'Not provided'}
                    </p>
                  </div>

                  <div style={{
                    padding: '1.25rem',
                    background: 'rgba(248, 250, 252, 0.8)',
                    borderRadius: '0.75rem',
                    border: '1px solid rgba(226, 232, 240, 0.8)'
                  }}>
                    <label style={{
                      display: 'block',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      color: '#64748b',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      marginBottom: '0.5rem'
                    }}>
                      Last Login
                    </label>
                    <p style={{
                      fontSize: '1rem',
                      fontWeight: '600',
                      color: '#1f2937',
                      margin: 0
                    }}>
                      {user.lastLogin ? formatDate(user.lastLogin) : 'Never'}
                    </p>
                  </div>

                  <div style={{
                    padding: '1.25rem',
                    background: 'rgba(248, 250, 252, 0.8)',
                    borderRadius: '0.75rem',
                    border: '1px solid rgba(226, 232, 240, 0.8)'
                  }}>
                    <label style={{
                      display: 'block',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      color: '#64748b',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em',
                      marginBottom: '0.5rem'
                    }}>
                      Account Status
                    </label>
                    <span style={{
                      padding: '0.375rem 0.75rem',
                      fontSize: '0.75rem',
                      fontWeight: '600',
                      borderRadius: '0.5rem',
                      background: user.isActive 
                        ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)'
                        : 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
                      color: 'white',
                      textTransform: 'uppercase',
                      letterSpacing: '0.05em'
                    }}>
                      {user.isActive ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'boat' && (
          <div style={{ padding: '2rem' }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '1.5rem'
            }}>
              <h3 style={{
                fontSize: '1.5rem',
                fontWeight: '700',
                color: '#1f2937',
                margin: 0,
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem'
              }}>
                <span style={{ fontSize: '2rem' }}>🛥️</span>
                Boat Information
              </h3>
              
              {boatData && (
                <button
                  onClick={() => setShowBoatModal(true)}
                  style={{
                    padding: '0.5rem 1rem',
                    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.5rem',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                >
                  <span>✏️</span>
                  Edit Boat
                </button>
              )}
            </div>

            {loadingBoat ? (
              <div style={{
                textAlign: 'center',
                padding: '3rem',
                background: 'rgba(248, 250, 252, 0.8)',
                borderRadius: '1rem',
                border: '1px solid rgba(226, 232, 240, 0.8)'
              }}>
                <div style={{
                  width: '3rem',
                  height: '3rem',
                  borderRadius: '50%',
                  border: '3px solid #e5e7eb',
                  borderTop: '3px solid #3b82f6',
                  margin: '0 auto 1rem',
                  animation: 'spin 1s linear infinite'
                }}></div>
                <p style={{ color: '#6b7280', fontSize: '0.875rem', margin: 0 }}>Loading boat information...</p>
              </div>
            ) : boatData ? (
              <div style={{
                background: 'rgba(248, 250, 252, 0.8)',
                borderRadius: '1rem',
                border: '1px solid rgba(226, 232, 240, 0.8)',
                overflow: 'hidden'
              }}>
                {/* Boat Header */}
                <div style={{
                  background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  color: 'white',
                  padding: '1.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <div style={{
                    width: '3rem',
                    height: '3rem',
                    background: 'rgba(255, 255, 255, 0.2)',
                    borderRadius: '0.75rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.5rem'
                  }}>
                    🛥️
                  </div>
                  <div>
                    <h4 style={{
                      fontSize: '1.5rem',
                      fontWeight: '700',
                      margin: '0 0 0.25rem 0'
                    }}>
                      {boatData.boatName}
                    </h4>
                    <p style={{
                      fontSize: '0.875rem',
                      opacity: 0.9,
                      margin: 0,
                      textTransform: 'capitalize'
                    }}>
                      {boatData.boatType} • Registration: {boatData.registrationNumber}
                    </p>
                  </div>
                </div>

                {/* Boat Details */}
                <div style={{ padding: '1.5rem' }}>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
                    gap: '1rem' 
                  }}>
                    <div style={{
                      padding: '1rem',
                      background: 'white',
                      borderRadius: '0.5rem',
                      border: '1px solid rgba(226, 232, 240, 0.8)'
                    }}>
                      <label style={{
                        display: 'block',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        color: '#64748b',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '0.25rem'
                      }}>Length</label>
                      <p style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937', margin: 0 }}>
                        {boatData.length} feet
                      </p>
                    </div>

                    {boatData.manufacturer && (
                      <div style={{
                        padding: '1rem',
                        background: 'white',
                        borderRadius: '0.5rem',
                        border: '1px solid rgba(226, 232, 240, 0.8)'
                      }}>
                        <label style={{
                          display: 'block',
                          fontSize: '0.75rem',
                          fontWeight: '600',
                          color: '#64748b',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          marginBottom: '0.25rem'
                        }}>Manufacturer</label>
                        <p style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937', margin: 0 }}>
                          {boatData.manufacturer}
                        </p>
                      </div>
                    )}

                    {boatData.model && (
                      <div style={{
                        padding: '1rem',
                        background: 'white',
                        borderRadius: '0.5rem',
                        border: '1px solid rgba(226, 232, 240, 0.8)'
                      }}>
                        <label style={{
                          display: 'block',
                          fontSize: '0.75rem',
                          fontWeight: '600',
                          color: '#64748b',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          marginBottom: '0.25rem'
                        }}>Model</label>
                        <p style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937', margin: 0 }}>
                          {boatData.model}
                        </p>
                      </div>
                    )}

                    {boatData.year && (
                      <div style={{
                        padding: '1rem',
                        background: 'white',
                        borderRadius: '0.5rem',
                        border: '1px solid rgba(226, 232, 240, 0.8)'
                      }}>
                        <label style={{
                          display: 'block',
                          fontSize: '0.75rem',
                          fontWeight: '600',
                          color: '#64748b',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          marginBottom: '0.25rem'
                        }}>Year</label>
                        <p style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937', margin: 0 }}>
                          {boatData.year}
                        </p>
                      </div>
                    )}

                    {boatData.engineType && (
                      <div style={{
                        padding: '1rem',
                        background: 'white',
                        borderRadius: '0.5rem',
                        border: '1px solid rgba(226, 232, 240, 0.8)'
                      }}>
                        <label style={{
                          display: 'block',
                          fontSize: '0.75rem',
                          fontWeight: '600',
                          color: '#64748b',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          marginBottom: '0.25rem'
                        }}>Engine Type</label>
                        <p style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937', margin: 0, textTransform: 'capitalize' }}>
                          {boatData.engineType}
                        </p>
                      </div>
                    )}

                    {boatData.fuelType && (
                      <div style={{
                        padding: '1rem',
                        background: 'white',
                        borderRadius: '0.5rem',
                        border: '1px solid rgba(226, 232, 240, 0.8)'
                      }}>
                        <label style={{
                          display: 'block',
                          fontSize: '0.75rem',
                          fontWeight: '600',
                          color: '#64748b',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          marginBottom: '0.25rem'
                        }}>Fuel Type</label>
                        <p style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937', margin: 0, textTransform: 'capitalize' }}>
                          {boatData.fuelType}
                        </p>
                      </div>
                    )}

                    {boatData.maxCapacity && (
                      <div style={{
                        padding: '1rem',
                        background: 'white',
                        borderRadius: '0.5rem',
                        border: '1px solid rgba(226, 232, 240, 0.8)'
                      }}>
                        <label style={{
                          display: 'block',
                          fontSize: '0.75rem',
                          fontWeight: '600',
                          color: '#64748b',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          marginBottom: '0.25rem'
                        }}>Max Capacity</label>
                        <p style={{ fontSize: '1rem', fontWeight: '600', color: '#1f2937', margin: 0 }}>
                          {boatData.maxCapacity} people
                        </p>
                      </div>
                    )}

                    <div style={{
                      padding: '1rem',
                      background: 'white',
                      borderRadius: '0.5rem',
                      border: '1px solid rgba(226, 232, 240, 0.8)'
                    }}>
                      <label style={{
                        display: 'block',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        color: '#64748b',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '0.25rem'
                      }}>Status</label>
                      <p style={{ 
                        fontSize: '0.875rem', 
                        fontWeight: '600', 
                        margin: 0,
                        color: '#10b981'
                      }}>
                        ✅ Registered
                      </p>
                    </div>
                  </div>

                  {boatData.description && (
                    <div style={{
                      marginTop: '1rem',
                      padding: '1rem',
                      background: 'white',
                      borderRadius: '0.5rem',
                      border: '1px solid rgba(226, 232, 240, 0.8)'
                    }}>
                      <label style={{
                        display: 'block',
                        fontSize: '0.75rem',
                        fontWeight: '600',
                        color: '#64748b',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        marginBottom: '0.5rem'
                      }}>Description</label>
                      <p style={{ fontSize: '0.875rem', color: '#1f2937', margin: 0, lineHeight: '1.5' }}>
                        {boatData.description}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div style={{
                textAlign: 'center',
                padding: '3rem',
                background: 'rgba(248, 250, 252, 0.8)',
                borderRadius: '1rem',
                border: '2px dashed rgba(203, 213, 225, 0.8)'
              }}>
                <div style={{
                  width: '4rem',
                  height: '4rem',
                  background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem'
                }}>
                  <span style={{ fontSize: '1.5rem' }}>🛥️</span>
                </div>
                
                <h4 style={{
                  fontSize: '1.25rem',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '0.75rem'
                }}>
                  No Boat Registered
                </h4>
                
                <p style={{
                  fontSize: '0.875rem',
                  color: '#6b7280',
                  marginBottom: '2rem',
                  maxWidth: '24rem',
                  margin: '0 auto 2rem'
                }}>
                  Register your boat to access booking features and manage your vessel information.
                </p>

                <button
                  onClick={() => setShowBoatModal(true)}
                  style={{
                    padding: '0.875rem 2rem',
                    background: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.75rem',
                    fontSize: '0.875rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    margin: '0 auto'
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
                  <span>➕</span>
                  Register Your Boat
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'documents' && (
          <div style={{ padding: '2rem' }}>
            <h3 style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              color: '#1f2937',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem'
            }}>
              <span style={{ fontSize: '2rem' }}>📋</span>
              Documents & Licensing
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
              {/* Registration Papers */}
              <div style={{
                padding: '1.5rem',
                background: 'rgba(248, 250, 252, 0.8)',
                borderRadius: '1rem',
                border: '1px solid rgba(226, 232, 240, 0.8)',
                textAlign: 'center'
              }}>
                <div style={{
                  width: '3rem',
                  height: '3rem',
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem'
                }}>
                  <span style={{ fontSize: '1.25rem' }}>📄</span>
                </div>
                <h4 style={{
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '0.5rem'
                }}>
                  Registration Papers
                </h4>
                <p style={{
                  fontSize: '0.875rem',
                  color: '#6b7280',
                  marginBottom: '1rem'
                }}>
                  Upload your boat registration documents
                </p>
                <button style={{
                  padding: '0.5rem 1rem',
                  background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}>
                  Upload Files
                </button>
              </div>

              {/* Insurance Papers */}
              <div style={{
                padding: '1.5rem',
                background: 'rgba(248, 250, 252, 0.8)',
                borderRadius: '1rem',
                border: '1px solid rgba(226, 232, 240, 0.8)',
                textAlign: 'center'
              }}>
                <div style={{
                  width: '3rem',
                  height: '3rem',
                  background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem'
                }}>
                  <span style={{ fontSize: '1.25rem' }}>🛡️</span>
                </div>
                <h4 style={{
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '0.5rem'
                }}>
                  Insurance Papers
                </h4>
                <p style={{
                  fontSize: '0.875rem',
                  color: '#6b7280',
                  marginBottom: '1rem'
                }}>
                  Upload your boat insurance documents
                </p>
                <button style={{
                  padding: '0.5rem 1rem',
                  background: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}>
                  Upload Files
                </button>
              </div>

              {/* Boating License */}
              <div style={{
                padding: '1.5rem',
                background: 'rgba(248, 250, 252, 0.8)',
                borderRadius: '1rem',
                border: '1px solid rgba(226, 232, 240, 0.8)',
                textAlign: 'center'
              }}>
                <div style={{
                  width: '3rem',
                  height: '3rem',
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem'
                }}>
                  <span style={{ fontSize: '1.25rem' }}>🪪</span>
                </div>
                <h4 style={{
                  fontSize: '1.125rem',
                  fontWeight: '600',
                  color: '#374151',
                  marginBottom: '0.5rem'
                }}>
                  Boating License
                </h4>
                <p style={{
                  fontSize: '0.875rem',
                  color: '#6b7280',
                  marginBottom: '1rem'
                }}>
                  Upload your boating license documents
                </p>
                <button style={{
                  padding: '0.5rem 1rem',
                  background: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
                  color: 'white',
                  border: 'none',
                  borderRadius: '0.5rem',
                  fontSize: '0.875rem',
                  fontWeight: '500',
                  cursor: 'pointer'
                }}>
                  Upload Files
                </button>
              </div>
            </div>

            {/* Document Guidelines */}
            <div style={{
              marginTop: '2rem',
              padding: '1.5rem',
              background: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 100%)',
              borderRadius: '1rem',
              border: '1px solid rgba(191, 219, 254, 0.3)'
            }}>
              <h4 style={{
                fontSize: '1.125rem',
                fontWeight: '600',
                color: '#1e40af',
                marginBottom: '1rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <span>📋</span>
                Document Guidelines
              </h4>
              <ul style={{
                listStyleType: 'disc',
                paddingLeft: '1.25rem',
                color: '#1e40af',
                fontSize: '0.875rem',
                lineHeight: '1.6',
                margin: 0
              }}>
                <li>Upload clear, high-quality scans or photos of documents</li>
                <li>Ensure all text is legible and document corners are visible</li>
                <li>Accepted formats: PDF, JPG, PNG (max 10MB per file)</li>
                <li>Keep documents up-to-date and renew before expiration</li>
                <li>All uploaded documents are securely stored and encrypted</li>
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      {showEditModal && (
        <EditProfileModal
          onClose={() => setShowEditModal(false)}
        />
      )}

      {showPasswordModal && (
        <ChangePasswordModal
          onClose={() => setShowPasswordModal(false)}
        />
      )}

      {showBoatModal && (
        <BoatManagementModal
          onClose={() => {
            setShowBoatModal(false);
            loadBoatData(); // Refresh boat data when modal closes
          }}
        />
      )}

      {showBoatPhotosModal && boatData && (
        <BoatPhotosModal
          onClose={() => setShowBoatPhotosModal(false)}
          boatId={boatData._id}
          onPhotoSelect={(photoUrl) => {
            // Here we could implement updating the user's profile picture
            console.log('Selected photo as profile picture:', photoUrl);
            // For now, just close the modal - the UserAvatar will automatically use the first boat photo
            setShowBoatPhotosModal(false);
          }}
        />
      )}
    </div>
    </>
  );
};