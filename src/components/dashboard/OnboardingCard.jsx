import React from 'react';
import { BookOpen } from 'lucide-react';

const OnboardingCard = () => {
  return (
    <div className="bg-blue-50/90 backdrop-blur-sm rounded-xl p-6 mb-8 border border-blue-100">
      <div className="flex items-start space-x-4">
        <div className="bg-blue-100 p-3 rounded-lg">
          <BookOpen className="h-6 w-6 text-blue-600" />
        </div>
        <div className="flex-1">
          <h2 className="text-lg font-semibold text-gray-900 mb-2">
            Vous êtes presque prêt à commencer à gagner de l'argent en tant qu'étudiant freelance, complétez simplement les étapes suivantes :
          </h2>
          <p className="text-sm text-gray-600">Il y a 12 mois</p>
        </div>
      </div>
    </div>
  );
};

export default OnboardingCard;