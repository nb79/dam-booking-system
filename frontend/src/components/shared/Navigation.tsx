import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { UserAvatar } from './UserAvatar';

interface NavigationProps {
  isPublic?: boolean;
}

export const Navigation: React.FC<NavigationProps> = ({ isPublic = false }) => {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
  };

  const isActiveRoute = (path: string) => {
    if (path === '/' && location.pathname === '/') return true;
    return location.pathname === path || location.pathname.startsWith(path);
  };

  // Public navigation items (shown when not authenticated)
  const publicNavItems = [
    { name: 'Home', href: '/', icon: '🏠' },
    { name: 'About', href: '/about', icon: 'ℹ️' },
    { name: 'FAQs', href: '/faqs', icon: '❓' },
    { name: 'Contact', href: '/contact', icon: '📞' }
  ];

  // Private navigation items (shown when authenticated)
  const privateNavItems = [
    {
      name: 'Dam Booking',
      href: '/booking',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      name: 'My Account',
      href: '/account',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
    }
  ];

  // Add admin portal if user is admin
  if (isAdmin) {
    privateNavItems.push({
      name: 'Admin Portal',
      href: '/admin',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    });
  }

  const navigationItems = isAuthenticated ? privateNavItems : publicNavItems;

  return (
    <nav className="nav">
      <div className="container">
        <div className="flex justify-between" style={{ height: '4.5rem' }}>
          {/* Logo and primary navigation */}
          <div className="flex items-center">
            <div>
              <Link to="/" className="nav-brand">
                <div className="nav-logo">
                  <svg style={{ width: '1.5rem', height: '1.5rem' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                  </svg>
                </div>
                <span style={{
                  background: 'linear-gradient(135deg, #0f172a 0%, #1e40af 50%, #0891b2 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  AquaBooking
                </span>
              </Link>
            </div>

            {/* Desktop navigation */}
            <div className="flex space-x-4" style={{ marginLeft: '3rem' }}>
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.5rem 1rem',
                    borderRadius: '0.75rem',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    textDecoration: 'none',
                    transition: 'all 0.3s ease',
                    background: isActiveRoute(item.href) 
                      ? 'linear-gradient(135deg, #eff6ff 0%, #ecfeff 100%)' 
                      : 'transparent',
                    color: isActiveRoute(item.href) ? '#1d4ed8' : '#475569',
                    boxShadow: isActiveRoute(item.href) ? '0 4px 6px rgba(0, 0, 0, 0.1)' : 'none'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActiveRoute(item.href)) {
                      e.currentTarget.style.background = '#f8fafc';
                      e.currentTarget.style.color = '#0f172a';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActiveRoute(item.href)) {
                      e.currentTarget.style.background = 'transparent';
                      e.currentTarget.style.color = '#475569';
                    }
                  }}
                >
                  {typeof item.icon === 'string' ? (
                    <span style={{ fontSize: '1rem' }}>{item.icon}</span>
                  ) : (
                    <div style={{ 
                      width: '1.25rem', 
                      height: '1.25rem',
                      color: isActiveRoute(item.href) ? '#2563eb' : '#94a3b8'
                    }}>
                      {item.icon}
                    </div>
                  )}
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </div>

          {/* Right side - Auth buttons or user menu */}
          <div className="flex items-center space-x-4">
            {isAuthenticated ? (
              // Authenticated user menu
              <>
                <div className="flex items-center space-x-4">
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ 
                      fontSize: '0.875rem', 
                      fontWeight: 500, 
                      color: '#111827',
                      margin: 0
                    }}>
                      {user?.firstName} {user?.lastName}
                    </p>
                    <div style={{ marginTop: '0.25rem' }}>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        padding: '0.125rem 0.5rem',
                        borderRadius: '0.25rem',
                        fontSize: '0.75rem',
                        fontWeight: 500,
                        background: isAdmin ? '#f3e8ff' : '#dcfce7',
                        color: isAdmin ? '#7c3aed' : '#16a34a'
                      }}>
                        {user?.role}
                      </span>
                    </div>
                  </div>

                  {user && (
                    <UserAvatar 
                      user={user} 
                      size="medium"
                    />
                  )}
                </div>

                <button
                  onClick={handleLogout}
                  className="btn btn-primary"
                  style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}
                >
                  Sign out
                </button>
              </>
            ) : (
              // Public user buttons
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  style={{
                    color: '#374151',
                    padding: '0.5rem 0.75rem',
                    borderRadius: '0.375rem',
                    fontSize: '0.875rem',
                    fontWeight: 500,
                    textDecoration: 'none',
                    transition: 'color 0.3s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#2563eb'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#374151'}
                >
                  Log in
                </Link>
                <Link
                  to="/register"
                  className="btn btn-primary"
                  style={{ fontSize: '0.875rem' }}
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div style={{ display: 'none' }}>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '0.5rem',
                borderRadius: '0.375rem',
                color: '#9ca3af',
                border: 'none',
                background: 'transparent',
                cursor: 'pointer'
              }}
            >
              <span style={{ position: 'absolute', width: '1px', height: '1px', overflow: 'hidden' }}>Open main menu</span>
              {isMobileMenuOpen ? (
                <svg style={{ width: '1.5rem', height: '1.5rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg style={{ width: '1.5rem', height: '1.5rem' }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu - Hidden for now, can be enabled later */}
        {false && isMobileMenuOpen && (
          <div>
            <div style={{ paddingTop: '0.5rem', paddingBottom: '0.75rem' }}>
              {navigationItems.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '0.75rem 1rem',
                    borderLeft: `4px solid ${isActiveRoute(item.href) ? '#2563eb' : 'transparent'}`,
                    fontSize: '1rem',
                    fontWeight: 500,
                    textDecoration: 'none',
                    background: isActiveRoute(item.href) ? '#eff6ff' : 'transparent',
                    color: isActiveRoute(item.href) ? '#1d4ed8' : '#6b7280'
                  }}
                >
                  {typeof item.icon === 'string' ? (
                    <span style={{ fontSize: '1.25rem' }}>{item.icon}</span>
                  ) : (
                    item.icon
                  )}
                  <span>{item.name}</span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};