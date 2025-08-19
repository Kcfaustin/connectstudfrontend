import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProjectActionButtons = () => {
  const navigate = useNavigate();

  return (
    <div className="flex justify-between items-center bg-white rounded-xl shadow-sm p-6">
      <button
        type="button"
        onClick={() => navigate('/dashboard')}
        className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
      >
        Annuler
      </button>
      <div className="space-x-4">
        <button
          type="button"
          className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
        >
          Sauvegarder comme brouillon
        </button>
        <button
          type="submit"
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium"
        >
          Publier le projet
        </button>
      </div>
    </div>
  );
};

export default ProjectActionButtons;