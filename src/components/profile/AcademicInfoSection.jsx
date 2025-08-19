import React from 'react';

const AcademicInfoSection = ({ profile, handleInputChange }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Informations académiques</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Université <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={profile.university || ''}
            onChange={(e) => handleInputChange('university', e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Nom de votre université"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Domaine d'étude <span className="text-red-500">*</span>
          </label>
          <select
            value={profile.field_of_study || ''}
            onChange={(e) => handleInputChange('field_of_study', e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="">Sélectionnez votre domaine</option>
            <option value="Informatique">Informatique</option>
            <option value="Mathématiques">Mathématiques</option>
            <option value="Physique">Physique</option>
            <option value="Chimie">Chimie</option>
            <option value="Biologie">Biologie</option>
            <option value="Économie">Économie</option>
            <option value="Gestion">Gestion</option>
            <option value="Droit">Droit</option>
            <option value="Médecine">Médecine</option>
            <option value="Ingénierie">Ingénierie</option>
            <option value="Architecture">Architecture</option>
            <option value="Design">Design</option>
            <option value="Marketing">Marketing</option>
            <option value="Communication">Communication</option>
            <option value="Langues">Langues</option>
            <option value="Histoire">Histoire</option>
            <option value="Géographie">Géographie</option>
            <option value="Philosophie">Philosophie</option>
            <option value="Psychologie">Psychologie</option>
            <option value="Sociologie">Sociologie</option>
            <option value="Autre">Autre</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Année d'étude <span className="text-red-500">*</span>
          </label>
          <select
            value={profile.study_level || 'master'}
            onChange={(e) => handleInputChange('study_level', e.target.value)}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="licence">Licence</option>
            <option value="master">Master</option>
            <option value="doctorat">Doctorat</option>
            <option value="autre">Autre</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default AcademicInfoSection;