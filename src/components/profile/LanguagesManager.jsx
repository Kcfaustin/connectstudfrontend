import React, { useState } from 'react';
import { Plus, X } from 'lucide-react';

const LanguagesManager = ({ languages = [], onLanguagesChange }) => {
  const [newLanguage, setNewLanguage] = useState('');

  const addLanguage = () => {
    if (newLanguage.trim() && !languages.includes(newLanguage.trim())) {
      const updatedLanguages = [...languages, newLanguage.trim()];
      onLanguagesChange(updatedLanguages);
      setNewLanguage('');
    }
  };

  const removeLanguage = (languageToRemove) => {
    const updatedLanguages = languages.filter(language => language !== languageToRemove);
    onLanguagesChange(updatedLanguages);
  };

  return (
    <div className="mb-6">
      <label className="block text-sm font-medium text-gray-700 mb-2">Langues parlées</label>
      <div className="flex space-x-2 mb-3">
        <input
          type="text"
          value={newLanguage}
          onChange={(e) => setNewLanguage(e.target.value)}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="Ajouter une langue"
          onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addLanguage())}
        />
        <button
          type="button"
          onClick={addLanguage}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {languages.map((language, index) => (
          <span key={index} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm flex items-center space-x-1">
            <span>{language}</span>
            <button
              type="button"
              onClick={() => removeLanguage(language)}
              className="text-green-600 hover:text-green-800"
            >
              <X className="h-3 w-3" />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
};

export default LanguagesManager;