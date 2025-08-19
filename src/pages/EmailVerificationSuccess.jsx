import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle, ArrowRight } from 'lucide-react';
import { toast } from 'react-toastify';

const EmailVerificationSuccess = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [countdown, setCountdown] = useState(5);
  const [isRedirecting, setIsRedirecting] = useState(false);

  useEffect(() => {
    // Récupérer les paramètres de l'URL
    const status = searchParams.get('status');
    const id = searchParams.get('id');
    const hash = searchParams.get('hash');
    const signature = searchParams.get('signature');

    let cleanup;
    
    if (status === 'just_verified') {
      toast.success('🎉 Félicitations ! Votre email a été vérifié avec succès.');
      cleanup = startCountdown();
    } else if (status === 'already_verified') {
      toast.info('✅ Votre email était déjà vérifié !');
      cleanup = startCountdown();
    } else if (id && hash) {
      // Appeler l'API de vérification
      verifyEmail(id, hash, signature);
    } else {
      // Si pas de paramètres, rediriger directement
      toast.success('Email vérifié avec succès !');
      cleanup = startCountdown();
    }

    // Nettoyer le timer si le composant est démonté
    return () => {
      if (cleanup) {
        cleanup();
      }
    };
  }, [searchParams]);

  const verifyEmail = async (id, hash, signature) => {
    try {
      // Utiliser l'URL de l'API depuis les variables d'environnement ou fallback
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      const response = await fetch(`${apiUrl}/api/email/verify/${id}/${hash}?signature=${signature}`);
      const data = await response.json();
      
      if (data.success) {
        toast.success(data.message);
        startCountdown();
      } else {
        toast.error(data.message || 'Erreur lors de la vérification');
        setTimeout(() => navigate('/'), 3000);
      }
    } catch (error) {
      console.error('Erreur de vérification:', error);
      toast.error('Erreur lors de la vérification de l\'email');
      setTimeout(() => navigate('/'), 3000);
    }
  };

  const startCountdown = () => {
    if (isRedirecting) return;
    
    const timer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsRedirecting(true);
          
          // Vérifier si l'utilisateur est connecté avant de rediriger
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
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Nettoyer le timer si le composant est démonté
    return () => clearInterval(timer);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center">
      <div className="bg-white rounded-xl shadow-2xl p-8 max-w-md w-full mx-4 text-center">
        <div className="mb-6">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="h-8 w-8 text-green-600" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Email vérifié avec succès !
          </h1>
          <p className="text-gray-600">
            Votre compte est maintenant entièrement actif.
          </p>
        </div>

        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
          <h3 className="font-semibold text-green-900 mb-2">
            Prochaines étapes :
          </h3>
          <ul className="text-sm text-green-800 space-y-1 text-left">
            <li>• Vous pouvez maintenant publier des projets</li>
            <li>• Accédez à votre tableau de bord</li>
            <li>• Complétez votre profil</li>
          </ul>
        </div>

        <div className="flex items-center justify-center space-x-2 text-gray-600 mb-6">
          <span>Redirection automatique dans</span>
          <span className="font-bold text-blue-600">{countdown}</span>
          <span>seconde{countdown > 1 ? 's' : ''}</span>
        </div>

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
                  message: 'Connectez-vous pour accéder à votre dashboard.',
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
      </div>
    </div>
  );
};

export default EmailVerificationSuccess;
