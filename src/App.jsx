import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import HomePage from './pages/HomePage';
import Dashboard from './pages/Dashboard';
import BrowsePage from './pages/BrowsePage';
import ProfilePage from './pages/ProfilePage';
import PostProjectPage from './pages/PostProjectPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ChatPage from './pages/ChatPage';
import EmailVerificationSuccess from './pages/EmailVerificationSuccess';
import EmailVerification from './pages/EmailVerification';
import ProtectedRoute from './components/auth/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/email-verification" element={<EmailVerification />} />
        <Route path="/email-verification/:id/:hash" element={<EmailVerification />} />
        <Route path="/email-verification-success" element={<EmailVerificationSuccess />} />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute message="Veuillez vous connecter pour accéder à votre dashboard">
              <Dashboard />
            </ProtectedRoute>
          } 
        />
        <Route path="/browse" element={<BrowsePage />} />
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute message="Veuillez vous connecter pour accéder à votre profil">
              <ProfilePage />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/post-project" 
          element={
            <ProtectedRoute message="Veuillez vous connecter pour publier un projet">
              <PostProjectPage />
            </ProtectedRoute>
          } 
        />
        <Route path="/project/:id" element={<ProjectDetailPage />} />
        <Route 
          path="/chat" 
          element={
            <ProtectedRoute message="Veuillez vous connecter pour accéder aux messages">
              <ChatPage />
            </ProtectedRoute>
          } 
        />
      </Routes>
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
        theme="light"
      />
    </Router>
  );
}

export default App;