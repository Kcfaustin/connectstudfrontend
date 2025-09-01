import React, { useState, useRef, useEffect, useCallback } from 'react';
import { BookOpen, Bell, User, LogOut } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../axios';
import { getToken, removeToken, getDashboardUrl } from '../../auth';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const notificationRef = useRef(null);
  const userMenuRef = useRef(null);

   const fetchUserData = useCallback(async () => {
    try {
      const token = getToken();
      if (!token) {
        setCurrentUser(null);
        setLoading(false);
        return;
      }

      const response = await api.get('user/profile');
      setCurrentUser({
        ...response.data,
        token // On conserve le token
      });
    } catch (error) {
      console.error("Erreur de chargement utilisateur:", error);
      if (error.response?.status === 401) {
        removeToken();
      }
      setCurrentUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUserData();
  }, []);

  // Note: La protection de la route /dashboard est maintenant gérée par ProtectedRoute

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handlePostProject = () => {
    navigate('/post-project');
  };

  const handleLogout = async () => {
    try {
      await api.post('auth/logout');
      removeToken();
      setCurrentUser(null);
      toast.info('Vous avez été déconnecté');
      navigate('/');
    } catch (error) {
      console.error('Erreur de déconnexion:', error);
      if (error.response?.status === 401) {
        // Si le token était invalide, on se déconnecte quand même
        removeToken();
        setCurrentUser(null);
        navigate('/');
      } else {
        toast.error('Erreur lors de la déconnexion');
      }
    }
  };

  const getUserTypeDisplay = () => {
    if (currentUser?.userType === 'client') {
      return '👤 Client';
    } else if (currentUser?.userType === 'freelancer') {
      return '💼 Freelancer';
    }
    return '👤 Utilisateur';
  };

  const getUserDisplayName = () => {
    if (currentUser?.firstName && currentUser?.lastName) {
      return `${currentUser.firstName} ${currentUser.lastName}`;
    } else if (currentUser?.email) {
      // Extraire le nom à partir de l'email (partie avant le @)
      const emailPrefix = currentUser.email.split('@')[0];
      // Capitaliser la première lettre et remplacer les points/underscores par des espaces
      return emailPrefix
        .replace(/[._]/g, ' ')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    }
    return 'Utilisateur';
  };

  return (
    <nav className="bg-white shadow-sm border-b relative z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <button 
              onClick={() => navigate(getDashboardUrl())}
              className="flex items-center space-x-2 hover:opacity-80 transition-opacity"
            >
              <BookOpen className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">ConnectStud</span>
            </button>
            <div className="hidden md:flex space-x-6">
              <button 
                onClick={() => navigate(getDashboardUrl())}
                className={`px-3 py-2 text-sm font-medium ${
                  location.pathname === '/dashboard' || location.pathname === '/'
                    ? 'text-blue-600 border-b-2 border-blue-600' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Tableau de bord
              </button>
              <button 
                onClick={() => navigate('/browse')}
                className={`px-3 py-2 text-sm font-medium ${
                  location.pathname === '/browse'
                    ? 'text-blue-600 border-b-2 border-blue-600' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Parcourir les projets
              </button>
              <button className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium">
                Mes projets
              </button>
              <button 
                onClick={() => navigate('/chat')}
                className={`px-3 py-2 text-sm font-medium ${
                  location.pathname === '/chat'
                    ? 'text-blue-600 border-b-2 border-blue-600' 
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Messages
              </button>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="relative" ref={notificationRef}>
              <button 
                className="text-gray-600 hover:text-gray-900 relative"
                onClick={() => setShowNotifications(!showNotifications)}
              >
                <Bell className="h-5 w-5" />
              </button>
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <h3 className="text-sm font-semibold text-gray-900">Notifications</h3>
                  </div>
                  <div className="px-4 py-8 text-center">
                    <Bell className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 text-sm">Aucune notification disponible</p>
                  </div>
                </div>
              )}
            </div>
            <button 
              onClick={handlePostProject}
              className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Publier un projet
            </button>
            <div className="relative" ref={userMenuRef}>
              <button 
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-2 text-sm hover:bg-gray-50 rounded-lg px-3 py-2 transition-colors"
              >
                <div className="w-8 h-8 bg-gray-300 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4" />
                </div>
                <div className="text-left">
                  <div className="text-gray-700 font-medium">
                    {getUserDisplayName()}
                  </div>
                  <div className="text-xs text-gray-500">
                    {getUserTypeDisplay()}
                  </div>
                </div>
              </button>
              
              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                  <div className="px-4 py-3 border-b border-gray-100">
                    <div className="text-sm font-medium text-gray-900">
                      {getUserDisplayName()}
                    </div>
                    <div className="text-sm text-gray-500">{currentUser?.email}</div>
                    <div className="text-xs text-blue-600 mt-1">{getUserTypeDisplay()}</div>
                  </div>
                  
                  <div className="py-2">
                    <button
                      onClick={() => {
                        navigate('/profile');
                        setShowUserMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                    >
                      <User className="h-4 w-4" />
                      <span>Mon profil</span>
                    </button>
                    <button
                      onClick={() => {
                        navigate('/dashboard');
                        setShowUserMenu(false);
                      }}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center space-x-2"
                    >
                      <BookOpen className="h-4 w-4" />
                      <span>Tableau de bord</span>
                    </button>
                  </div>
                  
                  <div className="border-t border-gray-100 py-2">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center space-x-2"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Se déconnecter</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;