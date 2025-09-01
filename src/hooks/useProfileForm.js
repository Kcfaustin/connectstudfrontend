// import { useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { toast } from 'react-toastify';
// import api from '../axios';
// import { getToken } from '../auth';

// export const useProfileForm = () => {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const [isLoading, setIsLoading] = useState(false);
  
//   const [profile, setProfile] = useState({
//     // Champs utilisateur (lecture seule)
//     first_name: '',
//     last_name: '',
//     email: '',
//     display_name: '',
    
//     // Champs profil (table profiles)
//     bio: '',
//     avatar: '',
//     phone: '',
//     location: '',
//     university: '',
//     study_level: 'master', // Pré-sélectionné comme "Master"
//     field_of_study: '',
//     graduation_year: null,
//     skills: [],
//     languages: [],
//     website: '',
//     linkedin_url: 'https://linkedin.com/in/votre-profil',
//     github_url: 'https://github.com/votre-nom-d\'utilisateur',
//     portfolio_url: 'https://monportfolio.com',
//     is_public: true,
//     hourly_rate: 0,
//     currency: 'XOF',
//     availability: 'disponible',
//   });
  
//   // ID du profil existant (pour distinguer création vs mise à jour)
//   const [existingProfileId, setExistingProfileId] = useState(null);

//   useEffect(() => {
//     if (id) {
//       // Mode édition : charger le profil existant
//       const fetchProfile = async () => {
//         console.log('Début de fetchProfile pour id:', id);
//         setIsLoading(true);
//         try {
//           const response = await api.get(`/profiles/${id}`);
//           console.log('Profil chargé:', response.data);
//           const profileData = response.data;
          
//           setProfile({
//             first_name: profileData.first_name || '',
//             last_name: profileData.last_name || '',
//             display_name: profileData.display_name || '',
//             bio: profileData.bio || '',
//             avatar: profileData.avatar || '',
//             phone: profileData.phone || '',
//             email: profileData.email || '',
//             location: profileData.location || '',
//             university: profileData.university || '',
//             study_level: profileData.study_level || 'master',
//             field_of_study: profileData.field_of_study || '',
//             graduation_year: profileData.graduation_year || null,
//             skills: profileData.skills || [],
//             languages: profileData.languages || [],
//             website: profileData.website || '',
//             linkedin_url: profileData.linkedin_url || 'https://linkedin.com/in/votre-profil',
//             github_url: profileData.github_url || 'https://github.com/votre-nom-d\'utilisateur',
//             portfolio_url: profileData.portfolio_url || 'https://monportfolio.com',
//             is_public: profileData.is_public !== undefined ? profileData.is_public : true,
//             hourly_rate: profileData.hourly_rate || 0,
//             currency: profileData.currency || 'XOF',
//             availability: profileData.availability || 'disponible'
//           });
//         } catch (error) {
//           console.error('Erreur lors du chargement du profil:', {
//             status: error.response?.status,
//             data: error.response?.data,
//           });
//           toast.error('Erreur lors du chargement du profil');
//         } finally {
//           setIsLoading(false);
//         }
//       };
      
//       fetchProfile();
//     } else {
//       // Mode création : vérifier si l'utilisateur a déjà un profil
//       const fetchUserDataAndProfile = async () => {
//         console.log('Début de fetchUserDataAndProfile pour création/édition de profil');
//         setIsLoading(true);
//         try {
//           // Récupérer les données utilisateur
//           const userResponse = await api.get('/user/profile');
//           console.log('Données utilisateur chargées:', userResponse.data);
//           const userData = userResponse.data;
          
//           // Vérifier si l'utilisateur a déjà un profil
//           try {
//             const profileResponse = await api.get('/freelance-profiles/my-profile');
//             console.log('Profil existant trouvé:', profileResponse.data);
//             const profileData = profileResponse.data;
            
//             // Mode édition : charger le profil existant avec les données utilisateur
//             setProfile({
//               // Champs utilisateur (lecture seule)
//               first_name: userData.first_name || '',
//               last_name: userData.last_name || '',
//               email: userData.email || '',
//               display_name: userData.first_name && userData.last_name 
//                 ? `${userData.first_name} ${userData.last_name}` 
//                 : userData.first_name || 'Utilisateur',
              
//               // Champs profil (backend)
//               bio: profileData.bio || '',
//               avatar: profileData.avatar || '',
//               phone: profileData.phone || '',
//               location: profileData.location || '',
//               university: profileData.university || '',
//               study_level: profileData.study_level || 'master',
//               field_of_study: profileData.field_of_study || '',
//               graduation_year: profileData.graduation_year || null,
//               skills: profileData.skills || [],
//               languages: profileData.languages || [],
//               website: profileData.website || '',
//               linkedin_url: profileData.linkedin_url || 'https://linkedin.com/in/votre-profil',
//               github_url: profileData.github_url || 'https://github.com/votre-nom-d\'utilisateur',
//               portfolio_url: profileData.portfolio_url || 'https://monportfolio.com',
//               is_public: profileData.is_public !== undefined ? profileData.is_public : true,
//               hourly_rate: profileData.hourly_rate || 0,
//               currency: profileData.currency || 'XOF',
//               availability: profileData.availability || 'disponible'
//             });
            
//             // Stocker l'ID du profil existant pour la mise à jour
//             setExistingProfileId(profileData.id);
            
//           } catch (profileError) {
//             // Pas de profil existant : mode création
//             console.log('Aucun profil trouvé, mode création');
            
//             setProfile(prev => {
//               const updatedProfile = {
//                 ...prev,
//                 first_name: userData.first_name || '',
//                 last_name: userData.last_name || '',
//                 email: userData.email || '',
//                 display_name: userData.first_name && userData.last_name 
//                   ? `${userData.first_name} ${userData.last_name}` 
//                   : userData.first_name || 'Utilisateur'
//               };
              
//               console.log('Profil mis à jour avec les données utilisateur (création):', updatedProfile);
//               return updatedProfile;
//             });
//           }
//         } catch (error) {
//           console.error('Erreur lors du chargement des données utilisateur:', {
//             status: error.response?.status,
//             data: error.response?.data,
//           });
//           toast.error('Erreur lors du chargement des données utilisateur');
//         } finally {
//           setIsLoading(false);
//         }
//       };
      
//       fetchUserDataAndProfile();
//     }
//   }, [id]);

//   const handleInputChange = (field, value) => {
//     console.log(`Champ modifié: ${field} = ${value}`);
//     if (field === 'currency') {
//       setProfile(prev => ({ ...prev, [field]: value.slice(0, 3) }));
//     } else if (['bio'].includes(field)) {
//       setProfile(prev => ({ ...prev, [field]: value.slice(0, 1000) }));
//     } else if (['phone'].includes(field)) {
//       setProfile(prev => ({ ...prev, [field]: value.slice(0, 20) }));
//     } else if (['first_name', 'last_name', 'location'].includes(field)) {
//       setProfile(prev => ({ ...prev, [field]: value.slice(0, 100) }));
//     } else if (['display_name'].includes(field)) {
//       setProfile(prev => ({ ...prev, [field]: value.slice(0, 150) }));
//     } else if (['university', 'field_of_study'].includes(field)) {
//       setProfile(prev => ({ ...prev, [field]: value.slice(0, 200) }));
//     } else if (['website', 'linkedin_url', 'github_url', 'portfolio_url'].includes(field)) {
//       setProfile(prev => ({ ...prev, [field]: value.slice(0, 255) }));
//     } else {
//       setProfile(prev => ({ ...prev, [field]: value }));
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     console.log('1. Début de handleSubmit, id:', id);
//     console.log('2. Token actuel:', getToken());
//     setIsLoading(true);

//     try {
//       console.log('3. Création de profileData');
//       const profileData = {
//         first_name: profile.first_name?.slice(0, 100) || '',
//         last_name: profile.last_name?.slice(0, 100) || '',
//         display_name: profile.display_name?.slice(0, 150) || '',
//         bio: profile.bio?.slice(0, 1000) || '',
//         avatar: profile.avatar || null,
//         phone: profile.phone?.slice(0, 20) || null,
//         location: profile.location?.slice(0, 100) || null,
//         university: profile.university?.slice(0, 200) || null,
//         study_level: profile.study_level || 'master',
//         field_of_study: profile.field_of_study?.slice(0, 200) || null,
//         graduation_year: profile.graduation_year || null,
//         skills: profile.skills || [],
//         languages: profile.languages || [],
//         website: profile.website || null,
//         linkedin_url: profile.linkedin_url || null,
//         github_url: profile.github_url || null,
//         portfolio_url: profile.portfolio_url || null,
//         is_public: profile.is_public !== undefined ? profile.is_public : true,
//         hourly_rate: profile.hourly_rate || 0,
//         currency: profile.currency || 'XOF',
//         availability: profile.availability || 'disponible'
//       };

//       console.log('4. Données envoyées:', JSON.stringify(profileData, null, 2));

//       console.log('5. Envoi de la requête');
//       // Utiliser existingProfileId pour déterminer s'il faut faire PUT ou POST
//       const profileId = id || existingProfileId;
//       const response = profileId 
//         ? await api.put(`/profiles/${profileId}`, profileData)
//         : await api.post('/profiles', profileData);

//       console.log('6. Réponse du serveur:', JSON.stringify(response.data, null, 2));

//       toast.success(profileId ? 'Profil mis à jour !' : 'Profil créé !');

//       // Vérification uniquement en mode mise à jour, ou utiliser l'ID de la réponse en mode création
//       console.log('7. Vérification après mise à jour');
//       const finalProfileId = profileId || response.data.id;
//       if (finalProfileId) {
//         const check = await api.get(`/profiles/${finalProfileId}`);
//         console.log('8. Vérification profil:', JSON.stringify(check.data, null, 2));
//       }

//       setTimeout(() => {
//         console.log('9. Redirection vers /dashboard');
//         navigate('/dashboard');
//       }, 2000);
//     } catch (error) {
//       console.error('Erreur dans handleSubmit:', {
//         message: error.message,
//         status: error.response?.status,
//         data: error.response?.data,
//         stack: error.stack
//       });
//       toast.error(`Erreur: ${error.response?.data?.message || error.message}`);
//       if (error.response?.status === 401) {
//         toast.error('Session expirée, veuillez vous reconnecter');
//         setTimeout(() => navigate('/login'), 2000);
//       } else if (error.response?.status === 409) {
//         // Le profil existe déjà, essayer de le mettre à jour
//         console.log('Profil existant détecté, tentative de mise à jour...');
//         if (existingProfileId) {
//           try {
//             const updateResponse = await api.put(`/profiles/${existingProfileId}`, {
//               first_name: profile.first_name?.slice(0, 100) || '',
//               last_name: profile.last_name?.slice(0, 100) || '',
//               display_name: profile.display_name?.slice(0, 150) || '',
//               bio: profile.bio?.slice(0, 1000) || '',
//               avatar: profile.avatar || null,
//               phone: profile.phone?.slice(0, 20) || null,
//               location: profile.location?.slice(0, 100) || null,
//               university: profile.university?.slice(0, 200) || null,
//               study_level: profile.study_level || 'master',
//               field_of_study: profile.field_of_study?.slice(0, 200) || null,
//               graduation_year: profile.graduation_year || null,
//               skills: profile.skills || [],
//               languages: profile.languages || [],
//               website: profile.website || null,
//               linkedin_url: profile.linkedin_url || null,
//               github_url: profile.github_url || null,
//               portfolio_url: profile.portfolio_url || null,
//               is_public: profile.is_public !== undefined ? profile.is_public : true,
//               hourly_rate: profile.hourly_rate || 0,
//               currency: profile.currency || 'XOF',
//               availability: profile.availability || 'disponible'
//             });
//             toast.success('Profil mis à jour !');
//             setTimeout(() => navigate('/dashboard'), 2000);
//           } catch (updateError) {
//             toast.error('Erreur lors de la mise à jour du profil');
//             console.error('Erreur mise à jour:', updateError);
//           }
//         } else {
//           toast.error('Profil déjà existant. Veuillez recharger la page.');
//         }
//       } else if (error.response?.status === 422) {
//         Object.entries(error.response.data.errors).forEach(([field, errors]) => {
//           toast.error(`${field}: ${errors.join(', ')}`);
//         });
//       } else if (error.response) {
//         toast.error(error.response.data?.message || `Erreur serveur (${error.response.status})`);
//       } else if (error.request) {
//         console.error('Pas de réponse:', error.request);
//         toast.error('Le serveur ne répond pas');
//       } else {
//         console.error('Erreur de configuration:', error.message);
//         toast.error('Erreur de configuration de la requête');
//       }
//     } finally {
//       console.log('10. Fin de handleSubmit');
//       setIsLoading(false);
//     }
//   };

//   const handleAvatarUpload = async (file) => {
//     if (!file) return;
    
//     try {
//       console.log('Début de téléversement avatar');
//       const formData = new FormData();
//       formData.append('avatar', file);
      
//       // Utiliser l'ID du profil existant ou créer un endpoint générique
//       const profileId = existingProfileId || 'upload';
//       const response = await api.post(`/profiles/${profileId}/avatar`, formData, {
//         headers: {
//           'Content-Type': 'multipart/form-data'
//         }
//       });
      
//       setProfile(prev => ({ ...prev, avatar: response.data.avatar_url }));
//       toast.success('Photo de profil mise à jour');
//     } catch (error) {
//       console.error('Erreur lors du téléversement:', error.response?.data);
//       toast.error('Erreur lors du téléversement de la photo');
//     }
//   };

//   return {
//     profile,
//     setProfile,
//     handleInputChange,
//     handleSubmit,
//     handleAvatarUpload,
//     isLoading,
//     isEditing: !!id
//   };
// };

import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../axios';
import { getToken } from '../auth';

export const useProfileForm = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isLoading, setIsLoading] = useState(false);
  
  const [profile, setProfile] = useState({
    // Champs utilisateur (lecture seule)
    first_name: '',
    last_name: '',
    email: '',
    display_name: '',
    
    // Champs profil (table profiles)
    bio: '',
    avatar: '',
    phone: '',
    location: '',
    university: '',
    study_level: 'master', // Pré-sélectionné comme "Master"
    field_of_study: '',
    graduation_year: null,
    skills: [],
    languages: [], // Tableau de chaînes de caractères pour les langues sélectionnées
    website: '',
    linkedin_url: 'https://linkedin.com/in/votre-profil',
    github_url: 'https://github.com/votre-nom-d\'utilisateur',
    portfolio_url: 'https://monportfolio.com',
    is_public: true,
    hourly_rate: 0,
    currency: 'XOF',
    availability: 'disponible',
  });
  
  // ID du profil existant (pour distinguer création vs mise à jour)
  const [existingProfileId, setExistingProfileId] = useState(null);

  useEffect(() => {
    if (id) {
      // Mode édition : charger le profil existant
      const fetchProfile = async () => {
        console.log('Début de fetchProfile pour id:', id);
        setIsLoading(true);
        try {
          const response = await api.get(`/profiles/${id}`);
          console.log('Profil chargé:', response.data);
          const profileData = response.data;
          
          setProfile({
            first_name: profileData.first_name || '',
            last_name: profileData.last_name || '',
            display_name: profileData.display_name || '',
            bio: profileData.bio || '',
            avatar: profileData.avatar || '',
            phone: profileData.phone || '',
            email: profileData.email || '',
            location: profileData.location || '',
            university: profileData.university || '',
            study_level: profileData.study_level || 'master',
            field_of_study: profileData.field_of_study || '',
            graduation_year: profileData.graduation_year || null,
            skills: profileData.skills || [],
            languages: Array.isArray(profileData.languages) ? profileData.languages : [],
            website: profileData.website || '',
            linkedin_url: profileData.linkedin_url || '',
            github_url: profileData.github_url || '',
            portfolio_url: profileData.portfolio_url || '',
            is_public: profileData.is_public !== undefined ? profileData.is_public : true,
            hourly_rate: profileData.hourly_rate || 0,
            currency: profileData.currency || 'XOF',
            availability: profileData.availability || 'disponible'
          });
        } catch (error) {
          console.error('Erreur lors du chargement du profil:', {
            status: error.response?.status,
            data: error.response?.data,
          });
          toast.error('Erreur lors du chargement du profil');
        } finally {
          setIsLoading(false);
        }
      };
      
      fetchProfile();
    } else {
      // Mode création : vérifier si l'utilisateur a déjà un profil
      const fetchUserDataAndProfile = async () => {
        console.log('Début de fetchUserDataAndProfile pour création/édition de profil');
        setIsLoading(true);
        try {
          // Récupérer les données utilisateur
          const userResponse = await api.get('/user/profile');
          console.log('Données utilisateur chargées:', userResponse.data);
          const userData = userResponse.data;
          
          // Vérifier si l'utilisateur a déjà un profil
          try {
            const profileResponse = await api.get('/freelance-profiles/my-profile');
            console.log('Profil existant trouvé:', profileResponse.data);
            const profileData = profileResponse.data;
            
            // Mode édition : charger le profil existant avec les données utilisateur
            setProfile({
              // Champs utilisateur (lecture seule)
              first_name: userData.first_name || '',
              last_name: userData.last_name || '',
              email: userData.email || '',
              display_name: userData.first_name && userData.last_name 
                ? `${userData.first_name} ${userData.last_name}` 
                : userData.first_name || 'Utilisateur',
              
              // Champs profil (backend)
              bio: profileData.bio || '',
              avatar: profileData.avatar || '',
              phone: profileData.phone || '',
              location: profileData.location || '',
              university: profileData.university || '',
              study_level: profileData.study_level || 'master',
              field_of_study: profileData.field_of_study || '',
              graduation_year: profileData.graduation_year || null,
              skills: profileData.skills || [],
              languages: Array.isArray(profileData.languages) ? profileData.languages : [],
              website: profileData.website || '',
              linkedin_url: profileData.linkedin_url || '',
              github_url: profileData.github_url || '',
              portfolio_url: profileData.portfolio_url || '',
              is_public: profileData.is_public !== undefined ? profileData.is_public : true,
              hourly_rate: profileData.hourly_rate || 0,
              currency: profileData.currency || 'XOF',
              availability: profileData.availability || 'disponible'
            });
            
            // Stocker l'ID du profil existant pour la mise à jour
            setExistingProfileId(profileData.id);
            
          } catch (profileError) {
            // Pas de profil existant : mode création
            console.log('Aucun profil trouvé, mode création');
            
            setProfile(prev => {
              const updatedProfile = {
                ...prev,
                first_name: userData.first_name || '',
                last_name: userData.last_name || '',
                email: userData.email || '',
                display_name: userData.first_name && userData.last_name 
                  ? `${userData.first_name} ${userData.last_name}` 
                  : userData.first_name || 'Utilisateur'
              };
              
              console.log('Profil mis à jour avec les données utilisateur (création):', updatedProfile);
              return updatedProfile;
            });
          }
        } catch (error) {
          console.error('Erreur lors du chargement des données utilisateur:', {
            status: error.response?.status,
            data: error.response?.data,
          });
          toast.error('Erreur lors du chargement des données utilisateur');
        } finally {
          setIsLoading(false);
        }
      };
      
      fetchUserDataAndProfile();
    }
  }, [id]);

  const handleInputChange = (field, value) => {
    console.log(`Champ modifié: ${field} = ${value}`);
    if (field === 'currency') {
      setProfile(prev => ({ ...prev, [field]: value.slice(0, 3) }));
    } else if (['bio'].includes(field)) {
      setProfile(prev => ({ ...prev, [field]: value.slice(0, 1000) }));
    } else if (['phone'].includes(field)) {
      setProfile(prev => ({ ...prev, [field]: value.slice(0, 20) }));
    } else if (['first_name', 'last_name', 'location'].includes(field)) {
      setProfile(prev => ({ ...prev, [field]: value.slice(0, 100) }));
    } else if (['display_name'].includes(field)) {
      setProfile(prev => ({ ...prev, [field]: value.slice(0, 150) }));
    } else if (['university', 'field_of_study'].includes(field)) {
      setProfile(prev => ({ ...prev, [field]: value.slice(0, 200) }));
    } else if (['website', 'linkedin_url', 'github_url', 'portfolio_url'].includes(field)) {
      setProfile(prev => ({ ...prev, [field]: value.slice(0, 255) }));
    } else {
      setProfile(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log('1. Début de handleSubmit, id:', id);
    console.log('2. Token actuel:', getToken());
    setIsLoading(true);

    try {
      console.log('3. Création de profileData');
      const profileData = {
        first_name: profile.first_name?.slice(0, 100) || '',
        last_name: profile.last_name?.slice(0, 100) || '',
        display_name: profile.display_name?.slice(0, 150) || '',
        bio: profile.bio?.slice(0, 1000) || '',
        avatar: profile.avatar || null,
        phone: profile.phone?.slice(0, 20) || null,
        location: profile.location?.slice(0, 100) || null,
        university: profile.university?.slice(0, 200) || null,
        study_level: profile.study_level || 'master',
        field_of_study: profile.field_of_study?.slice(0, 200) || null,
        graduation_year: profile.graduation_year || null,
        skills: profile.skills || [],
        languages: Array.isArray(profile.languages) ? profile.languages : [],
        website: profile.website || null,
        linkedin_url: profile.linkedin_url || '',
        github_url: profile.github_url || '',
        portfolio_url: profile.portfolio_url || '',
        is_public: profile.is_public !== undefined ? profile.is_public : true,
        hourly_rate: profile.hourly_rate || 0,
        currency: profile.currency || 'XOF',
        availability: profile.availability || 'disponible'
      };

      console.log('4. Données envoyées:', JSON.stringify(profileData, null, 2));

      console.log('5. Envoi de la requête');
      // Utiliser existingProfileId pour déterminer s'il faut faire PUT ou POST
      const profileId = id || existingProfileId;
      const response = profileId 
        ? await api.put(`/profiles/${profileId}`, profileData)
        : await api.post('/profiles', profileData);

      console.log('6. Réponse du serveur:', JSON.stringify(response.data, null, 2));

      toast.success(profileId ? 'Profil mis à jour !' : 'Profil créé !');

      // Vérification uniquement en mode mise à jour, ou utiliser l'ID de la réponse en mode création
      console.log('7. Vérification après mise à jour');
      const finalProfileId = profileId || response.data.id;
      if (finalProfileId) {
        const check = await api.get(`/profiles/${finalProfileId}`);
        console.log('8. Vérification profil:', JSON.stringify(check.data, null, 2));
      }

      setTimeout(() => {
        console.log('9. Redirection vers /dashboard');
        navigate('/dashboard');
      }, 2000);
    } catch (error) {
      console.error('Erreur dans handleSubmit:', {
        message: error.message,
        status: error.response?.status,
        data: error.response?.data,
        stack: error.stack
      });
      toast.error(`Erreur: ${error.response?.data?.message || error.message}`);
      if (error.response?.status === 401) {
        toast.error('Session expirée, veuillez vous reconnecter');
        setTimeout(() => navigate('/login'), 2000);
      } else if (error.response?.status === 409) {
        // Le profil existe déjà, essayer de le mettre à jour
        console.log('Profil existant détecté, tentative de mise à jour...');
        if (existingProfileId) {
          try {
            const updateResponse = await api.put(`/profiles/${existingProfileId}`, {
              first_name: profile.first_name?.slice(0, 100) || '',
              last_name: profile.last_name?.slice(0, 100) || '',
              display_name: profile.display_name?.slice(0, 150) || '',
              bio: profile.bio?.slice(0, 1000) || '',
              avatar: profile.avatar || null,
              phone: profile.phone?.slice(0, 20) || null,
              location: profile.location?.slice(0, 100) || null,
              university: profile.university?.slice(0, 200) || null,
              study_level: profile.study_level || 'master',
              field_of_study: profile.field_of_study?.slice(0, 200) || null,
              graduation_year: profile.graduation_year || null,
              skills: profile.skills || [],
              languages: Array.isArray(profile.languages) ? profile.languages : [],
              website: profile.website || null,
              linkedin_url: profile.linkedin_url || '',
              github_url: profile.github_url || '',
              portfolio_url: profile.portfolio_url || '',
              is_public: profile.is_public !== undefined ? profile.is_public : true,
              hourly_rate: profile.hourly_rate || 0,
              currency: profile.currency || 'XOF',
              availability: profile.availability || 'disponible'
            });
            toast.success('Profil mis à jour !');
            setTimeout(() => navigate('/dashboard'), 2000);
          } catch (updateError) {
            toast.error('Erreur lors de la mise à jour du profil');
            console.error('Erreur mise à jour:', updateError);
          }
        } else {
          toast.error('Profil déjà existant. Veuillez recharger la page.');
        }
      } else if (error.response?.status === 422) {
        Object.entries(error.response.data.errors).forEach(([field, errors]) => {
          toast.error(`${field}: ${errors.join(', ')}`);
        });
      } else if (error.response) {
        toast.error(error.response.data?.message || `Erreur serveur (${error.response.status})`);
      } else if (error.request) {
        console.error('Pas de réponse:', error.request);
        toast.error('Le serveur ne répond pas');
      } else {
        console.error('Erreur de configuration:', error.message);
        toast.error('Erreur de configuration de la requête');
      }
    } finally {
      console.log('10. Fin de handleSubmit');
      setIsLoading(false);
    }
  };

  const handleAvatarUpload = async (file) => {
    if (!file) return;
    
    try {
      console.log('Début de téléversement avatar');
      const formData = new FormData();
      formData.append('avatar', file);
      
      // Utiliser l'ID du profil existant ou créer un endpoint générique
      const profileId = existingProfileId || 'upload';
      const response = await api.post(`/profiles/${profileId}/avatar`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      });
      
      setProfile(prev => ({ ...prev, avatar: response.data.avatar_url }));
      toast.success('Photo de profil mise à jour');
    } catch (error) {
      console.error('Erreur lors du téléversement:', error.response?.data);
      toast.error('Erreur lors du téléversement de la photo');
    }
  };

  return {
    profile,
    setProfile,
    handleInputChange,
    handleSubmit,
    handleAvatarUpload,
    isLoading,
    isEditing: !!id
  };
};
