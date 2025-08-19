import React, { useState, useEffect } from 'react';
import { Mail, User, Monitor, CheckCircle, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../axios';

const OnboardingSteps = () => {
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isResending, setIsResending] = useState(false);

  // Récupérer les données utilisateur
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await api.get('user/profile');
        setUserData(response.data);
      } catch (error) {
        console.error('Erreur lors du chargement des données utilisateur:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, []);

  // Fonction pour renvoyer l'email de vérification
  const handleResendEmail = async () => {
    setIsResending(true);
    try {
      const response = await api.post('email/resend-from-dashboard');
      const message = response.data.message;
      
      // Vérifier si l'email est déjà vérifié
      if (message.includes('déjà vérifié') || response.data.verified) {
        toast.info(message);
        // Forcer la mise à jour des données utilisateur
        await refreshUserData();
      } else {
        toast.success(message);
      }
    } catch (error) {
      console.error('Erreur envoi email:', error);
      console.error('Détails de l\'erreur:', {
        status: error.response?.status,
        message: error.response?.data?.message,
        errors: error.response?.data?.errors
      });
      
      const errorMessage = error.response?.data?.message || 'Erreur lors de l\'envoi de l\'email de vérification.';
      toast.error(errorMessage);
    } finally {
      setIsResending(false);
    }
  };

  // Fonction pour rafraîchir les données utilisateur
  const refreshUserData = async () => {
    try {
      setIsLoading(true);
      const response = await api.get('user/profile');
      const newUserData = response.data;
      
      // Mettre à jour l'état avec les nouvelles données
      setUserData(newUserData);
      
      // Afficher le message approprié selon le statut
      if (newUserData.email_verified) {
        toast.success('🎉 Email vérifié avec succès !');
      } else {
        toast.info('Données mises à jour - Email pas encore vérifié');
      }
      
      console.log('Données utilisateur mises à jour:', {
        email_verified: newUserData.email_verified,
        email: newUserData.email
      });
      
    } catch (error) {
      console.error('Erreur lors du rafraîchissement des données:', error);
      toast.error('Erreur lors de la mise à jour');
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="bg-white/90 backdrop-blur-sm rounded-lg shadow-sm border p-6">
          <div className="flex items-center justify-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">Chargement...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Email Verification */}
      <div key="email-verification" className="bg-white/90 backdrop-blur-sm rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className={`p-3 rounded-lg ${
              userData?.email_verified === true
                ? 'bg-green-100' 
                : 'bg-yellow-100'
            }`}>
              {userData?.email_verified === true ? (
                <CheckCircle className="h-5 w-5 text-green-600" />
              ) : (
                <AlertCircle className="h-5 w-5 text-yellow-600" />
              )}
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Adresse e-mail</h3>
              <p className="text-sm text-gray-600">
                {userData?.email_verified === true
                  ? 'Votre email est vérifié et votre profil est sécurisé'
                  : 'Vérifiez votre adresse e-mail pour sécuriser votre profil'
                }
              </p>
              {userData?.email_verified !== true && (
                <div className="flex items-center space-x-2 mt-1">
                  <button
                    onClick={refreshUserData}
                    className="text-xs text-blue-600 hover:text-blue-800 underline"
                    title="Vérifier maintenant"
                  >
                    Vérifier maintenant
                  </button>
                </div>
              )}
              {userData?.email_verified !== true && userData?.email && (
                <p className="text-xs text-gray-500 mt-1">
                  Email : {userData.email}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-2">
                      {userData?.email_verified === true ? (
            <>
              <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-medium flex items-center">
                <CheckCircle className="h-4 w-4 mr-1" />
                Vérifié
              </div>
              <button
                onClick={refreshUserData}
                className="bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-2 rounded-lg text-sm transition-colors"
                title="Rafraîchir"
              >
                ↻
              </button>
            </>
          ) : (
            <button
              onClick={handleResendEmail}
              disabled={isResending || isLoading}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center"
            >
              {isResending ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Envoi...
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4 mr-1" />
                  Renvoyer l'email
                </>
              )}
            </button>
          )}
          </div>
        </div>
      </div>

      {/* Update Profile */}
      <div key="update-profile" className="bg-white/90 backdrop-blur-sm rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-gray-100 p-3 rounded-lg">
              <User className="h-5 w-5 text-gray-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Mettre à jour votre profil</h3>
              <p className="text-sm text-gray-600">Un profil complet augmente vos chances d'être embauché</p>
            </div>
          </div>
          <button 
            onClick={() => navigate('/profile')}
            className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Page de profil
          </button>
        </div>
      </div>

      {/* Browse Projects */}
      <div key="browse-projects" className="bg-white/90 backdrop-blur-sm rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-gray-100 p-3 rounded-lg">
              <Monitor className="h-5 w-5 text-gray-600" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Postulez à votre premier projet</h3>
              <p className="text-sm text-gray-600">Parcourez les projets et postulez à votre premier projet</p>
            </div>
          </div>
          <button 
            onClick={() => navigate('/browse')}
            className="bg-pink-600 hover:bg-pink-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            Parcourir les projets
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingSteps;