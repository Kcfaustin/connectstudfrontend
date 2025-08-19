import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../axios';
import { ArrowRight, CheckCircle, XCircle } from 'lucide-react';

const EmailVerification = () => {
  const [searchParams] = useSearchParams();
  const { id, hash } = useParams();
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);
  const [countdown, setCountdown] = useState(5);
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    const verifyEmail = async () => {
      // Utiliser les paramètres d'URL en priorité, sinon les paramètres de recherche
      const userId = id || searchParams.get('token');
      const userHash = hash || searchParams.get('hash');

      if (!userId || !userHash) {
        toast.error('Lien de vérification invalide');
        setIsLoading(false);
        return;
      }

      try {
        const response = await api.get(`/email/verify/${userId}/${userHash}`);
        
        if (response.status === 200) {
          setIsSuccess(true);
          toast.success('Email vérifié avec succès !');
        }
      } catch (error) {
        console.error('Erreur lors de la vérification:', error);
        
        if (error.response?.status === 403) {
          toast.info('Votre email est déjà vérifié');
          setIsSuccess(true);
        } else {
          toast.error('Erreur lors de la vérification de l\'email');
          setIsSuccess(false);
        }
      } finally {
        setIsLoading(false);
      }
    };

    // Vérifier si les paramètres sont disponibles avant d'exécuter
    if (id || searchParams.get('token')) {
      verifyEmail();
    } else {
      setIsLoading(false);
    }
  }, [id, hash, searchParams]);

  useEffect(() => {
    if (isSuccess && !isLoading && !isRedirecting) {
      const timer = setInterval(() => {
        setCountdown((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            setIsRedirecting(true);
            
            // Utiliser setTimeout pour éviter les conflits de navigation
            setTimeout(() => {
              const token = localStorage.getItem('currentUser');
              if (token) {
                navigate('/dashboard', { replace: true });
              } else {
                navigate('/', {
                  replace: true,
                  state: {
                    message: 'Email vérifié ! Connectez-vous pour accéder à votre dashboard.',
                    showAuthModal: true
                  }
                });
              }
            }, 100);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isSuccess, isLoading, isRedirecting, navigate]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full mx-4">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto mb-4"></div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Vérification en cours...</h2>
            <p className="text-gray-600">Veuillez patienter pendant que nous vérifions votre email.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full mx-4">
        <div className="text-center">
          {isSuccess ? (
            <>
              <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Email vérifié !</h2>
              <p className="text-gray-600 mb-6">
                Votre adresse email a été vérifiée avec succès. Vous allez être redirigé dans {countdown} seconde{countdown > 1 ? 's' : ''}...
              </p>
              <button
                onClick={() => {
                  if (isRedirecting) return;
                  setIsRedirecting(true);
                  const token = localStorage.getItem('currentUser');
                  if (token) {
                    navigate('/dashboard', { replace: true });
                  } else {
                    navigate('/', {
                      replace: true,
                      state: {
                        message: 'Email vérifié ! Connectez-vous pour accéder à votre dashboard.',
                        showAuthModal: true
                      }
                    });
                  }
                }}
                disabled={isRedirecting}
                className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 px-4 rounded-lg transition-colors flex items-center justify-center"
              >
                <span>{isRedirecting ? 'Redirection...' : 'Aller au tableau de bord'}</span>
                <ArrowRight className="h-4 w-4 ml-2" />
              </button>
            </>
          ) : (
            <>
              <XCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Erreur de vérification</h2>
              <p className="text-gray-600 mb-6">
                Une erreur s'est produite lors de la vérification de votre email. Veuillez réessayer ou contacter le support.
              </p>
              <button
                onClick={() => navigate('/', { replace: true })}
                className="w-full bg-gray-600 hover:bg-gray-700 text-white font-medium py-3 px-4 rounded-lg transition-colors"
              >
                Retour à l'accueil
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmailVerification;
