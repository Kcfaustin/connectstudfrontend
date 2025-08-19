// src/components/profile/ProfilePage.js
import React, { useRef } from 'react';
import Header from '../components/shared/Header';
import ProfilePictureSection from '../components/profile/ProfilePictureSection';
import PersonalInfoSection from '../components/profile/PersonalInfoSection';
import AcademicInfoSection from '../components/profile/AcademicInfoSection';
import ProfessionalInfoSection from '../components/profile/ProfessionalInfoSection';
import ProfileActionButtons from '../components/profile/ProfileActionButtons';
import { useProfileForm } from '../hooks/useProfileForm';

const ProfilePage = () => {
  const fileInputRef = useRef(null);
  const {
    profile,
    handleInputChange,
    handleSubmit,
    handleAvatarUpload,
    isLoading,
    isEditing
  } = useProfileForm();

  const handleAvatarClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      await handleAvatarUpload(file);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <form onSubmit={handleSubmit} className="space-y-8">
          <ProfilePictureSection 
            avatar={profile.avatar}
            onAvatarClick={handleAvatarClick}
          />
          
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            accept="image/*"
            className="hidden"
          />
          
          <PersonalInfoSection 
            profile={{
              first_name: profile.first_name,
              last_name: profile.last_name,
              email: profile.email,
              phone: profile.phone,
              location: profile.location
            }}
            handleInputChange={handleInputChange}
          />
          
          <AcademicInfoSection 
            profile={{
              university: profile.university,
              field_of_study: profile.field_of_study,
              study_level: profile.study_level
            }}
            handleInputChange={handleInputChange}
          />
          
          <ProfessionalInfoSection 
            profile={{
              bio: profile.bio,
              hourly_rate: profile.hourly_rate,
              portfolio_url: profile.portfolio_url,
              availability: profile.availability,
              is_public: profile.is_public,
              skills: profile.skills,
              languages: profile.languages,
              linkedin_url: profile.linkedin_url,
              github_url: profile.github_url
            }}
            handleInputChange={handleInputChange}
          />

          <ProfileActionButtons 
            isLoading={isLoading}
            isEditing={isEditing}
          />
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;