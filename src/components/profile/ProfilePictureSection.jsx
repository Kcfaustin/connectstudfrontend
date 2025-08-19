// src/components/profile/ProfilePictureSection.js
import React from 'react';
import { User, Camera } from 'lucide-react';

const ProfilePictureSection = ({ avatar, onAvatarClick }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm p-8">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Photo de profil</h2>
      <div className="flex items-center space-x-6">
        <div className="relative">
          {avatar ? (
            <img 
              src={avatar} 
              alt="Profile" 
              className="w-24 h-24 rounded-full object-cover"
            />
          ) : (
            <div className="w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
              <User className="h-12 w-12 text-gray-400" />
            </div>
          )}
          <button 
            type="button"
            onClick={onAvatarClick}
            className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full shadow-lg transition-colors"
          >
            <Camera className="h-4 w-4" />
          </button>
        </div>
        <div>
          <h3 className="font-semibold text-gray-900">Ajouter une photo</h3>
          <p className="text-sm text-gray-600">Une photo professionnelle augmente vos chances d'être embauché</p>
        </div>
      </div>
    </div>
  );
};

export default ProfilePictureSection;