import React from 'react';

const ProjectBudget = ({ project, handleInputChange }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Budget et paiement</h2>
      
      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-4">
            Type de budget *
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div 
              className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                project.budgetType === 'fixed' 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              onClick={() => handleInputChange('budgetType', 'fixed')}
            >
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="budgetType"
                  value="fixed"
                  checked={project.budgetType === 'fixed'}
                  onChange={(e) => handleInputChange('budgetType', e.target.value)}
                  className="text-blue-600"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">Prix fixe</h3>
                  <p className="text-sm text-gray-600">Payez un montant fixe pour le projet complet</p>
                </div>
              </div>
            </div>
            
            <div 
              className={`border-2 rounded-lg p-4 cursor-pointer transition-colors ${
                project.budgetType === 'hourly' 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              onClick={() => handleInputChange('budgetType', 'hourly')}
            >
              <div className="flex items-center space-x-3">
                <input
                  type="radio"
                  name="budgetType"
                  value="hourly"
                  checked={project.budgetType === 'hourly'}
                  onChange={(e) => handleInputChange('budgetType', e.target.value)}
                  className="text-blue-600"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">Tarif horaire</h3>
                  <p className="text-sm text-gray-600">Payez selon le temps passé sur le projet</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {project.budgetType === 'fixed' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Budget minimum (FCFA) *
              </label>
              <input
                type="number"
                required
                value={project.budgetMin}
                onChange={(e) => handleInputChange('budgetMin', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="25000"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Budget maximum (FCFA) *
              </label>
              <input
                type="number"
                required
                value={project.budgetMax}
                onChange={(e) => handleInputChange('budgetMax', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="75000"
              />
            </div>
          </div>
        )}

        {project.budgetType === 'hourly' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tarif horaire minimum (FCFA) *
              </label>
              <input
                type="number"
                required
                value={project.hourlyRateMin}
                onChange={(e) => handleInputChange('hourlyRateMin', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="2500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Tarif horaire maximum (FCFA) *
              </label>
              <input
                type="number"
                required
                value={project.hourlyRateMax}
                onChange={(e) => handleInputChange('hourlyRateMax', e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="7500"
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectBudget;