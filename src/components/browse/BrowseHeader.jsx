import React from 'react';
import { Search } from 'lucide-react';

const BrowseHeader = () => {
  return (
    <div className="bg-slate-700 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold mb-6">Parcourir</h1>
        <div className="flex items-center space-x-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher des projets"
              className="w-full pl-10 pr-4 py-3 rounded-lg bg-white text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
            Sauvegarder
          </button>
        </div>
        <div className="text-right">
          <button className="text-blue-300 hover:text-blue-200 text-sm">
            Afficher les options avancées
          </button>
        </div>
      </div>
    </div>
  );
};

export default BrowseHeader;