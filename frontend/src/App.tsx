import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { Layout } from './components/shared/Layout';
import { PublicLayout } from './components/shared/PublicLayout';
import { Login } from './components/auth/Login';
import { Register } from './components/auth/Register';
import { Dashboard } from './pages/Dashboard';
import { ProfileView } from './components/user/ProfileView';
import { AdminDashboard } from './components/admin/AdminDashboard';

// Public pages
import { Homepage } from './pages/public/Homepage';
import { AboutPage } from './pages/public/AboutPage';
import { FAQsPage } from './pages/public/FAQsPage';
import { ContactPage } from './pages/public/ContactPage';

// Protected pages
import { DamBookingPage } from './pages/protected/DamBookingPage';

import 'react-toastify/dist/ReactToastify.css';
import './App.css';

const AppContent: React.FC = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 to-cyan-700">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent mx-auto mb-4"></div>
          <p className="text-white text-lg font-medium">Loading AquaBooking...</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Public routes */}
      <Route 
        path="/" 
        element={
          <PublicLayout>
            <Homepage />
          </PublicLayout>
        } 
      />
      <Route 
        path="/about" 
        element={
          <PublicLayout>
            <AboutPage />
          </PublicLayout>
        } 
      />
      <Route 
        path="/faqs" 
        element={
          <PublicLayout>
            <FAQsPage />
          </PublicLayout>
        } 
      />
      <Route 
        path="/contact" 
        element={
          <PublicLayout>
            <ContactPage />
          </PublicLayout>
        } 
      />
      
      {/* Auth routes */}
      <Route 
        path="/login" 
        element={!isAuthenticated ? <Login /> : <Navigate to="/booking" replace />} 
      />
      <Route 
        path="/register" 
        element={!isAuthenticated ? <Register /> : <Navigate to="/booking" replace />} 
      />
      
      {/* Protected routes with layout */}
      <Route 
        path="/booking" 
        element={
          <ProtectedRoute>
            <Layout>
              <DamBookingPage />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/account" 
        element={
          <ProtectedRoute>
            <Layout>
              <ProfileView />
            </Layout>
          </ProtectedRoute>
        } 
      />
      <Route 
        path="/admin/*" 
        element={
          <ProtectedRoute adminOnly={true}>
            <Layout>
              <AdminDashboard />
            </Layout>
          </ProtectedRoute>
        } 
      />
      
      {/* Legacy redirects */}
      <Route 
        path="/dashboard" 
        element={<Navigate to="/booking" replace />} 
      />
      <Route 
        path="/profile" 
        element={<Navigate to="/account" replace />} 
      />
    </Routes>
  );
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <div className="App">
          <AppContent />
          <ToastContainer
            position="top-right"
            autoClose={5000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
          />
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
