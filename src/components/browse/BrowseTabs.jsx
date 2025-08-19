import React from 'react';

const BrowseTabs = ({ selectedTab, onTabChange }) => {
  return (
    <div className="bg-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-0">
          <button
            onClick={() => onTabChange('freelancers')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              selectedTab === 'freelancers' 
                ? 'text-white border-white' 
                : 'text-gray-300 border-transparent hover:text-white'
            }`}
          >
            Freelancers
          </button>
          <button
            onClick={() => onTabChange('projects')}
            className={`px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
              selectedTab === 'projects' 
                ? 'text-white border-white' 
                : 'text-gray-300 border-transparent hover:text-white'
            }`}
          >
            Projets
          </button>
        </div>
      </div>
    </div>
  );
};

export default BrowseTabs;