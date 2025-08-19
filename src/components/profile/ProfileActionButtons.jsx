// src/components/profile/ProfileActionButtons.js
import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProfileActionButtons = ({ isLoading, isEditing }) => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-between items-center bg-white rounded-xl shadow-sm p-6">
      <button
        type="button"
        onClick={() => navigate('/dashboard')}
        disabled={isLoading}
        className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
      >
        Annuler
      </button>
      <div className="space-x-4">
        <button
          type="button"
          disabled={isLoading}
          className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors disabled:opacity-50"
        >
          Sauvegarder comme brouillon
        </button>
        <button
          type="submit"
          disabled={isLoading}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              {isEditing ? 'Mise à jour...' : 'Création...'}
            </span>
          ) : (
            isEditing ? 'Mettre à jour le profil' : 'Publier mon profil'
          )}
        </button>
      </div>
    </div>
  );
};

export default ProfileActionButtons;