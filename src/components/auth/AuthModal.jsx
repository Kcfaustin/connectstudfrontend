import React, { useState } from 'react';
import { X, Mail, Lock, User } from 'lucide-react';
import api from '../../axios';
import { toast } from 'react-toastify';
import GoogleAuthButton from './GoogleAuthButton';
import GoogleAuthError from './GoogleAuthError';
import { useGoogleAuth } from '../../hooks/useGoogleAuth';
import { redirectToDashboard } from '../../auth';
import { validateDashboardUrl } from '../../utils/dashboardUtils';

const AuthModal = ({ isOpen, onClose, mode, onSuccess }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: ''
  });
  const { loading: googleLoading, error: googleError, handleGoogleLogin } = useGoogleAuth(onSuccess);





  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('Début de handleSubmit, mode:', mode);

    try {
      if (mode === 'login') {
        console.log('Envoi de la requête login:', { email: formData.email });
        const response = await api.post('auth/login', {
          email: formData.email,
          password: formData.password,
        });

        const user = response.data;
        console.log('Réponse login:', user);
        
        // Validation des données reçues
        validateDashboardUrl(user);
        
        localStorage.setItem('currentUser', JSON.stringify(user));
        toast.success('Connexion réussie');
        onSuccess();
        
        // Redirection vers le dashboard approprié selon le type d'utilisateur
        redirectToDashboard(user);
      } else {
        if (formData.password !== formData.confirmPassword) {
          toast.error("Les mots de passe ne correspondent pas.");
          return;
        }

        console.log('Envoi de la requête register:', {
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
        });
        const response = await api.post('auth/register', {
          first_name: formData.firstName,
          last_name: formData.lastName,
          email: formData.email,
          password: formData.password,
          password_confirmation: formData.confirmPassword,
        });

        const user = response.data;
        console.log('Réponse register:', user);
        
        // Validation des données reçues
        validateDashboardUrl(user);
        
        localStorage.setItem('currentUser', JSON.stringify(user));
        toast.success('Inscription réussie ! Vérifiez votre email pour activer votre compte.');
        onSuccess();
        
        // Redirection vers le dashboard approprié selon le type d'utilisateur
        redirectToDashboard(user);
      }
    } catch (error) {
      console.error('Erreur dans handleSubmit:', {
        status: error.response?.status,
        data: error.response?.data,
      });
      if (error.response?.status === 422) {
        toast.error("Erreur de validation : vérifiez les champs");
      } else if (error.response?.status === 401) {
        // Afficher le message spécifique du backend
        const errorMessage = error.response?.data?.message || "Identifiants incorrects";
        toast.error(errorMessage);
        // Nettoyer le token en cas d'erreur d'authentification
        localStorage.removeItem('currentUser');
        sessionStorage.removeItem('currentUser');
      } else {
        toast.error("Erreur serveur");
      }
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">
            {mode === 'login' ? 'Connexion' : 'Inscription'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          {/* Google Auth Error */}
          <GoogleAuthError error={googleError} onRetry={handleGoogleLogin} />
          
          {/* Google OAuth Button */}
          <div className="space-y-4">
            <GoogleAuthButton
              onClick={handleGoogleLogin}
              loading={googleLoading}
              disabled={false}
            />
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">ou</span>
              </div>
            </div>
          </div>
          {mode === 'signup' && (
            <>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Prénom *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => handleInputChange('firstName', e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Votre prénom"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nom *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => handleInputChange('lastName', e.target.value)}
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Votre nom"
                    />
                  </div>
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="votre.email@exemple.com"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Mot de passe *
            </label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="password"
                required
                value={formData.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="••••••••"
              />
            </div>
          </div>

          {mode === 'signup' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirmer le mot de passe *
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="password"
                  required
                  value={formData.confirmPassword}
                  onChange={(e) => handleInputChange('confirmPassword', e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="••••••••"
                />
              </div>
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors"
          >
            {mode === 'login' ? 'Se connecter' : 'S\'inscrire'}
          </button>
        </form>



        <div className="px-6 pb-6 text-center">
          <p className="text-sm text-gray-600">
            {mode === 'login' ? 'Pas encore de compte ?' : 'Déjà un compte ?'}
            <button
              type="button"
              onClick={() => {
                setFormData({
                  email: '',
                  password: '',
                  confirmPassword: '',
                  firstName: '',
                  lastName: ''
                });
              }}
              className="ml-1 text-blue-600 hover:text-blue-700 font-medium"
            >
              {mode === 'login' ? 'S\'inscrire' : 'Se connecter'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;
