import React from 'react';
import { FileText, Briefcase, BookOpen } from 'lucide-react';

const DashboardTabs = ({ activeTab, onTabChange }) => {
  const tabs = [
    {
      id: 'onboarding',
      label: 'Accueil',
      icon: BookOpen,
      description: 'Vue d\'ensemble et étapes d\'intégration'
    },
    {
      id: 'posted-projects',
      label: 'Mes projets postés',
      icon: FileText,
      description: 'Projets que vous avez publiés'
    },
    {
      id: 'my-projects',
      label: 'Mes participations',
      icon: Briefcase,
      description: 'Projets auxquels vous participez'
    }
  ];

  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-sm border mb-8">
      <div className="border-b border-gray-200">
        <nav className="flex space-x-8 px-6" aria-label="Tabs">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
      
      {/* Tab description */}
      <div className="px-6 py-3">
        <p className="text-sm text-gray-600">
          {tabs.find(tab => tab.id === activeTab)?.description}
        </p>
      </div>
    </div>
  );
};

export default DashboardTabs;