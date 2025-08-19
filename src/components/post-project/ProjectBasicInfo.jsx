import React from 'react';

const ProjectBasicInfo = ({ project, handleInputChange }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Informations de base</h2>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Titre du projet *
          </label>
          <input
            type="text"
            required
            value={project.title}
            onChange={(e) => handleInputChange('title', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Ex: Création d'un site web e-commerce"
          />
          <p className="text-xs text-gray-500 mt-1">
            Choisissez un titre accrocheur qui décrit clairement votre projet
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Catégorie *
          </label>
          <select
            required
            value={project.category}
            onChange={(e) => handleInputChange('category', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Sélectionnez une catégorie</option>
            <option value="web-development">Développement Web</option>
            <option value="mobile-development">Développement Mobile</option>
            <option value="design">Design & Graphisme</option>
            <option value="marketing">Marketing Digital</option>
            <option value="writing">Rédaction & Traduction</option>
            <option value="data">Data & Analytics</option>
            <option value="video">Vidéo & Animation</option>
            <option value="other">Autre</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Durée estimée *
          </label>
          <select
            required
            value={project.duration}
            onChange={(e) => handleInputChange('duration', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Sélectionnez la durée</option>
            <option value="less-than-week">Moins d'une semaine</option>
            <option value="1-2-weeks">1-2 semaines</option>
            <option value="2-4-weeks">2-4 semaines</option>
            <option value="1-2-months">1-2 mois</option>
            <option value="2-6-months">2-6 mois</option>
            <option value="more-than-6-months">Plus de 6 mois</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default ProjectBasicInfo;