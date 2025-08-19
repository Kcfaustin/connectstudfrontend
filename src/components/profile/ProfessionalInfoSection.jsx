import React from 'react';
import SkillsManager from './SkillsManager';
import LanguagesManager from './LanguagesManager';

const ProfessionalInfoSection = ({ 
  profile, 
  handleInputChange
}) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Informations professionnelles</h2>
      
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Biographie professionnelle <span className="text-red-500">*</span>
        </label>
        <textarea
          required
          rows={4}
          value={profile.bio || ''}
          onChange={(e) => handleInputChange('bio', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Décrivez votre expérience, vos compétences et ce qui vous rend unique..."
        />
        <p className="text-xs text-gray-500 mt-1">Maximum 1000 caractères</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Tarif horaire (FCFA) <span className="text-red-500">*</span>
          </label>
          <input
            type="number"
            value={profile.hourly_rate || 0}
            onChange={(e) => handleInputChange('hourly_rate', e.target.value)}
            required
            min="0"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="0"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Portefeuille (URL)</label>
          <input
            type="url"
            value={profile.portfolio_url || 'https://monportfolio.com'}
            onChange={(e) => handleInputChange('portfolio_url', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="https://monportfolio.com"
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">Disponibilité</label>
        <select
          value={profile.availability || 'disponible'}
          onChange={(e) => handleInputChange('availability', e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="disponible">Temps plein</option>
          <option value="partiellement_disponible">Temps partiel</option>
          <option value="indisponible">Non disponible</option>
        </select>
      </div>

      <div className="mb-6">
        <SkillsManager 
          skills={profile.skills || []}
          onSkillsChange={(skills) => handleInputChange('skills', skills)}
        />
      </div>

      <div className="mb-6">
        <LanguagesManager 
          languages={profile.languages || []}
          onLanguagesChange={(languages) => handleInputChange('languages', languages)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">LinkedIn</label>
          <input
            type="url"
            value={profile.linkedin_url || 'https://linkedin.com/in/votre-profil'}
            onChange={(e) => handleInputChange('linkedin_url', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="https://linkedin.com/in/votre-profil"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">GitHub</label>
          <input
            type="url"
            value={profile.github_url || 'https://github.com/votre-nom-d\'utilisateur'}
            onChange={(e) => handleInputChange('github_url', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="https://github.com/votre-nom-d'utilisateur"
          />
        </div>
      </div>

      <div className="mb-6">
        <label className="flex items-center text-sm font-medium text-gray-700 mb-2">
          <input
            type="checkbox"
            checked={profile.is_public !== undefined ? profile.is_public : true}
            onChange={(e) => handleInputChange('is_public', e.target.checked)}
            className="rounded border-gray-300 mr-2"
          />
          Profil visible publiquement
        </label>
        <p className="text-xs text-gray-500">Si activé, votre profil sera visible par les clients potentiels</p>
      </div>
    </div>
  );
};

export default ProfessionalInfoSection;