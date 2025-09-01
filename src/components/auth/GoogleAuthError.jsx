import React from 'react';
import { AlertCircle } from 'lucide-react';

const GoogleAuthError = ({ error, onRetry }) => {
  if (!error) return null;

  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
      <div className="flex items-start space-x-3">
        <AlertCircle className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
        <div className="flex-1">
          <h3 className="text-sm font-medium text-red-800">
            Erreur d'authentification Google
          </h3>
          <p className="text-sm text-red-700 mt-1">
            {error}
          </p>
          {onRetry && (
            <button
              onClick={onRetry}
              className="mt-2 text-sm text-red-600 hover:text-red-800 font-medium"
            >
              Réessayer
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default GoogleAuthError;
