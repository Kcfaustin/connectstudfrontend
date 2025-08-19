import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getToken } from '../../auth';

const ProtectedRoute = ({ children, message = 'Veuillez vous connecter pour accéder à cette page' }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const checkAuth = () => {
      const token = getToken();
      
      if (!token) {
        setIsAuthenticated(false);
        setIsLoading(false);
        // Rediriger vers la page d'accueil avec un message et ouvrir le modal
        navigate('/', { 
          replace: true,
          state: { message, showAuthModal: true }
        });
        return;
      }

      setIsAuthenticated(true);
      setIsLoading(false);
    };

    checkAuth();
  }, [navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Vérification de l'authentification...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return null; // Ne rien afficher car on redirige
  }

  return children;
};

export default ProtectedRoute;
