import React from 'react';

const ProjectDescription = ({ project, handleInputChange }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Description du projet</h2>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Description détaillée *
          </label>
          <textarea
            required
            rows={6}
            value={project.description}
            onChange={(e) => handleInputChange('description', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Décrivez votre projet en détail. Incluez les objectifs, les fonctionnalités attendues, les contraintes techniques, etc."
          />
          <p className="text-xs text-gray-500 mt-1">
            Plus votre description est détaillée, plus vous recevrez de propositions pertinentes
          </p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Livrables attendus
          </label>
          <textarea
            rows={3}
            value={project.deliverables}
            onChange={(e) => handleInputChange('deliverables', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Ex: Code source, documentation, fichiers de design, rapport de tests..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Niveau d'expérience requis
          </label>
          <select
            value={project.experienceLevel}
            onChange={(e) => handleInputChange('experienceLevel', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="beginner">Débutant</option>
            <option value="intermediate">Intermédiaire</option>
            <option value="expert">Expert</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default ProjectDescription;