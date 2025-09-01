import { useState, useEffect, useCallback } from 'react';
import { toast } from 'react-toastify';
import api from '../axios';
import { redirectToDashboard } from '../auth';

export const useGoogleAuth = (onSuccess) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleGoogleLogin = useCallback(async () => {
    setLoading(true);
    setError(null);
    console.log('🔄 Début de l\'authentification Google...');
    
    try {
      // Redirection directe vers l'endpoint de l'API
      // L'API ConnectStud gère la redirection vers Google OAuth
      const redirectUrl = `${import.meta.env.VITE_BASE_URL}/auth/google/redirect`;
      console.log('🔗 Redirection vers:', redirectUrl);
      
      // Rediriger directement l'utilisateur (pas de requête AJAX)
      window.location.href = redirectUrl;
      
    } catch (error) {
      console.error('❌ Erreur lors de la redirection Google:', error);
      setError('Erreur lors de la connexion avec Google');
      toast.error('Erreur lors de la connexion avec Google');
      setLoading(false);
    }
  }, []);

  const handleGoogleCallback = useCallback(async (code, state) => {
    console.log('🔄 Traitement du callback Google...', { code: code?.substring(0, 10) + '...', state });
    
    try {
      const response = await api.post('auth/google/callback', {
        code,
        state
      });
      
      console.log('✅ Callback Google réussi:', response.data);
      const user = response.data;
      localStorage.setItem('currentUser', JSON.stringify(user));
      toast.success('Connexion Google réussie');
      
      if (onSuccess) {
        onSuccess();
      }
      
      // Redirection vers le dashboard approprié selon le type d'utilisateur
      redirectToDashboard(user);
      
      // Clean up URL parameters
      window.history.replaceState({}, document.title, window.location.pathname);
    } catch (error) {
      console.error('❌ Erreur lors du callback Google:', {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data
      });
      
      let errorMessage = 'Erreur lors de la connexion avec Google';
      
      if (error.response?.status === 400) {
        errorMessage = 'Code d\'autorisation invalide ou expiré';
      } else if (error.response?.status === 422) {
        errorMessage = 'Paramètres de callback invalides';
      } else if (error.response?.data?.message) {
        errorMessage = error.response.data.message;
      }
      
      setError(errorMessage);
      toast.error(errorMessage);
    }
  }, [onSuccess]);

  // Handle Google OAuth callback on component mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const code = urlParams.get('code');
    const state = urlParams.get('state');
    
    console.log('🔍 Vérification des paramètres URL:', { 
      hasCode: !!code, 
      hasState: !!state,
      url: window.location.href 
    });
    
    if (code && state) {
      console.log('🎯 Paramètres Google OAuth détectés, traitement du callback...');
      handleGoogleCallback(code, state);
    }
  }, [handleGoogleCallback]);

  return {
    loading,
    error,
    handleGoogleLogin
  };
};
