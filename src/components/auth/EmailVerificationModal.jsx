import React, { useState } from 'react';
import { X, Mail, CheckCircle, AlertCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../../axios';

const EmailVerificationModal = ({ isOpen, onClose, userEmail }) => {
  const [isResending, setIsResending] = useState(false);

  const handleResendEmail = async () => {
    setIsResending(true);
    try {
      const response = await api.post('email/resend-from-dashboard');
      const message = response.data.message;
      toast.success(message);
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Erreur lors de l\'envoi de l\'email de vérification.';
      toast.error(errorMessage);
      console.error('Erreur envoi email:', error);
    } finally {
      setIsResending(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center">
            <Mail className="h-6 w-6 mr-2 text-blue-600" />
            Vérification d'email requise
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="flex items-start space-x-3">
            <AlertCircle className="h-5 w-5 text-yellow-500 mt-0.5" />
            <div>
              <p className="text-gray-700 mb-2">
                Pour publier des projets, vous devez d'abord vérifier votre adresse email.
              </p>
              <p className="text-sm text-gray-600">
                Email : <span className="font-medium">{userEmail}</span>
              </p>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2 flex items-center">
              <CheckCircle className="h-4 w-4 mr-1" />
              Étapes à suivre :
            </h3>
            <ol className="text-sm text-blue-800 space-y-1">
              <li>1. Vérifiez votre boîte email</li>
              <li>2. Cliquez sur le lien de vérification</li>
              <li>3. Revenez sur cette page</li>
              <li>4. Essayez de publier votre projet</li>
            </ol>
          </div>

          <div className="flex space-x-3">
            <button
              onClick={handleResendEmail}
              disabled={isResending}
              className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-lg font-medium transition-colors flex items-center justify-center"
            >
              {isResending ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Envoi...
                </>
              ) : (
                <>
                  <Mail className="h-4 w-4 mr-2" />
                  Renvoyer l'email
                </>
              )}
            </button>
            <button
              onClick={onClose}
              className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Fermer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmailVerificationModal;
