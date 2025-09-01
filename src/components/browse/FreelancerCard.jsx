// import React from 'react';
// import { User, Star } from 'lucide-react';

// const FreelancerCard = ({ freelancer }) => {
//   const getAvatarColor = (avatar) => {
//     const colors = {
//       blue: 'bg-blue-100 text-blue-600',
//       green: 'bg-green-100 text-green-600',
//       purple: 'bg-purple-100 text-purple-600',
//       orange: 'bg-orange-100 text-orange-600'
//     };
//     return colors[avatar] || colors.blue;
//   };

//   // Extraire les données de l'API
//   const user = freelancer.user || {};
//   const skills = freelancer.skills || [];
  
//   // Nom complet - utiliser les données du profil directement
//   const fullName = freelancer.display_name || 
//     (freelancer.first_name && freelancer.last_name 
//       ? `${freelancer.first_name} ${freelancer.last_name}` 
//       : 'Utilisateur');
  
//   // Bio (limiter à 100 caractères)
//   const shortBio = freelancer.bio 
//     ? (freelancer.bio.length > 100 ? freelancer.bio.substring(0, 100) + '...' : freelancer.bio)
//     : 'Aucune bio disponible';
  
//   // Localisation
//   const location = freelancer.location || 'Non spécifié';
  
//   // Niveau académique
//   const academicLevel = freelancer.study_level || 'Non spécifié';

//   return (
//     <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
//       <div className="flex items-start space-x-4 mb-4">
//         <div className={`w-16 h-16 rounded-full flex items-center justify-center ${getAvatarColor(freelancer.profile_photo)}`}>
//           <User className="h-8 w-8" />
//         </div>
//         <div className="flex-1">
//           <h3 className="font-semibold text-gray-900">{fullName}</h3>
//           <p className="text-sm text-gray-600">{academicLevel}</p>
//           <p className="text-sm text-gray-500">{location}</p>
//           <div className="flex items-center mt-2">
//             <div className="flex items-center">
//               {[1,2,3,4,5].map((star) => (
//                 <Star 
//                   key={star} 
//                   className="h-4 w-4 text-gray-300" 
//                 />
//               ))}
//             </div>
//             <span className="ml-2 text-sm text-gray-600">(avis)</span>
//           </div>
//         </div>
//       </div>
//       <p className="text-gray-700 text-sm mb-4">
//         {shortBio}
//       </p>
//       <div className="flex flex-wrap gap-2 mb-4">
//         {skills.length > 0 ? (
//           skills.slice(0, 3).map((skill, index) => (
//             <span key={index} className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs">
//               {skill.name || skill}
//             </span>
//           ))
//         ) : (
//           <span className="text-gray-500 text-xs">Aucune compétence spécifiée</span>
//         )}
//       </div>
//       <div className="flex items-center justify-between">
//         <span className="font-semibold text-gray-900">
//           {freelancer.availability === 'disponible' ? 'Disponible' : 
//            freelancer.availability === 'partiellement_disponible' ? 'Partiellement disponible' : 'Occupé'}
//         </span>
//         <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm transition-colors">
//           Contacter
//         </button>
//       </div>
//     </div>
//   );
// };

// export default FreelancerCard;

import React from 'react';
import { User, Star } from 'lucide-react';

const FreelancerCard = ({ freelancer }) => {
  const getAvatarColor = (avatar) => {
    const colors = {
      blue: 'bg-blue-100 text-blue-600',
      green: 'bg-green-100 text-green-600',
      purple: 'bg-purple-100 text-purple-600',
      orange: 'bg-orange-100 text-orange-600'
    };
    return colors[avatar] || colors.blue;
  };

  // Extraire les données de l'API
  const user = freelancer.user || {};
  const skills = freelancer.skills || [];
  const languages = Array.isArray(freelancer.languages) ? freelancer.languages : [];
  
  // Nom complet - utiliser les données du profil directement
  const fullName = freelancer.display_name || 
    (freelancer.first_name && freelancer.last_name 
      ? `${freelancer.first_name} ${freelancer.last_name}` 
      : 'Utilisateur');
  
  // Bio (limiter à 100 caractères)
  const shortBio = freelancer.bio 
    ? (freelancer.bio.length > 100 ? freelancer.bio.substring(0, 100) + '...' : freelancer.bio)
    : 'Aucune bio disponible';
  
  // Localisation
  const location = freelancer.location || 'Non spécifié';
  
  // Niveau académique
  const academicLevel = freelancer.study_level || 'Non spécifié';

  // Langues parlées (afficher les 2 premières)
  const displayLanguages = languages.length > 0 
    ? languages.slice(0, 2).join(', ') + (languages.length > 2 ? ` +${languages.length - 2}` : '')
    : 'Non spécifié';

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start space-x-4 mb-4">
        <div className={`w-16 h-16 rounded-full flex items-center justify-center ${getAvatarColor(freelancer.profile_photo)}`}>
          <User className="h-8 w-8" />
        </div>
        <div className="flex-1">
          <h3 className="font-semibold text-gray-900">{fullName}</h3>
          <p className="text-sm text-gray-600">{academicLevel}</p>
          <p className="text-sm text-gray-500">{location}</p>
          <p className="text-xs text-gray-500">Langues: {displayLanguages}</p>
          <div className="flex items-center mt-2">
            <div className="flex items-center">
              {[1,2,3,4,5].map((star) => (
                <Star 
                  key={star} 
                  className="h-4 w-4 text-gray-300" 
                />
              ))}
            </div>
            <span className="ml-2 text-sm text-gray-600">(avis)</span>
          </div>
        </div>
      </div>
      <p className="text-gray-700 text-sm mb-4">
        {shortBio}
      </p>
      <div className="flex flex-wrap gap-2 mb-4">
        {skills.length > 0 ? (
          skills.slice(0, 3).map((skill, index) => (
            <span key={index} className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-xs">
              {skill.name || skill}
            </span>
          ))
        ) : (
          <span className="text-gray-500 text-xs">Aucune compétence spécifiée</span>
        )}
      </div>
      <div className="flex items-center justify-between">
        <span className="font-semibold text-gray-900">
          {freelancer.availability === 'disponible' ? 'Disponible' : 
           freelancer.availability === 'partiellement_disponible' ? 'Partiellement disponible' : 'Occupé'}
        </span>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm transition-colors">
          Contacter
        </button>
      </div>
    </div>
  );
};

export default FreelancerCard;
