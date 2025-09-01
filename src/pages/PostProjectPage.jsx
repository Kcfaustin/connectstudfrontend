import React, { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, X, Loader2, Sparkles, Rocket } from 'lucide-react';
import { toast } from 'react-toastify';
import Header from '../components/shared/Header';
import EmailVerificationModal from '../components/auth/EmailVerificationModal';
import api from '../axios';

const PostProjectPage = () => {
  console.log('Rendu de PostProjectPage'); // Débogage
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [showEmailVerification, setShowEmailVerification] = useState(false);
  const [currentUserEmail, setCurrentUserEmail] = useState('');
  const [categories, setCategories] = useState([]);
  const [project, setProject] = useState({
    title: '',
    category_id: '',
    estimated_duration: '1-2_mois',
    description: '',
    deliverables: '',
    experience_level: 'intermediaire',
    budget_type: 'fixed',
    budget_min: '',
    budget_max: '',
    hourly_rate_min: '',
    hourly_rate_max: '',
    technologies_used: [],
    start_date: '',
    end_date: '',
  });
  const [newSkill, setNewSkill] = useState('');

  const handleInputChange = useCallback((field, value) => {
    setProject(prev => ({ ...prev, [field]: value }));
  }, []);

  const addSkill = useCallback(() => {
    if (newSkill.trim() && !project.technologies_used.includes(newSkill.trim())) {
      setProject(prev => ({
        ...prev,
        technologies_used: [...prev.technologies_used, newSkill.trim()]
      }));
      setNewSkill('');
    }
  }, [newSkill, project.technologies_used]);

  const handleNewSkillChange = useCallback((e) => {
    setNewSkill(e.target.value);
  }, []);

  const removeSkill = useCallback((skillToRemove) => {
    setProject(prev => ({
      ...prev,
      technologies_used: prev.technologies_used.filter(skill => skill !== skillToRemove)
    }));
  }, []);

  // Récupérer les catégories et vérifier le profil au chargement du composant
  React.useEffect(() => {
    const fetchData = async () => {
      try {
        // Récupérer les catégories depuis l'API
        const categoriesResponse = await api.get('/categories');
        setCategories(categoriesResponse.data);
        
        // Sélectionner automatiquement la première catégorie si disponible
        if (categoriesResponse.data.length > 0 && !project.category_id) {
          setProject(prev => ({ ...prev, category_id: categoriesResponse.data[0].id }));
        }

        // Vérifier si l'utilisateur a un profil complet
        try {
          const profileResponse = await api.get('freelance-profiles/my-profile');
          const userProfile = profileResponse.data;
          
          if (!userProfile?.id) {
            toast.warning('Veuillez d\'abord compléter votre profil avant de publier un projet.');
            setTimeout(() => {
              navigate('/profile');
            }, 3000);
          }
        } catch (profileError) {
          console.error('Erreur lors de la vérification du profil:', profileError);
          toast.warning('Veuillez d\'abord compléter votre profil avant de publier un projet.');
          setTimeout(() => {
            navigate('/profile');
          }, 3000);
        }
      } catch (error) {
        console.error('Erreur lors du chargement des catégories:', error);
        toast.error('Erreur lors du chargement des catégories');
      }
    };

    fetchData();
  }, [navigate]);
  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    setIsLoading(true);
  
    // Validation des champs
    if (!project.title.trim()) {
      toast.error('Le nom du projet est requis.');
      setIsLoading(false);
      return;
    }
    if (project.title.length < 5) {
      toast.error('Le nom du projet doit contenir au moins 5 caractères.');
      setIsLoading(false);
      return;
    }
    if (!project.description.trim()) {
      toast.error('La description du projet est requise.');
      setIsLoading(false);
      return;
    }
    if (project.description.length < 20) {
      toast.error('La description du projet doit contenir au moins 20 caractères.');
      setIsLoading(false);
      return;
    }
    if (!project.category_id) {
      toast.error('Veuillez sélectionner une catégorie pour votre projet.');
      setIsLoading(false);
      return;
    }
    if (!project.deliverables.trim()) {
      toast.error('Veuillez décrire les livrables du projet.');
      setIsLoading(false);
      return;
    }
    if (project.deliverables.length < 10) {
      toast.error('La description des livrables doit contenir au moins 10 caractères.');
      setIsLoading(false);
      return;
    }
    if (!project.start_date) {
      toast.error('Veuillez sélectionner une date de début pour le projet.');
      setIsLoading(false);
      return;
    }
    if (!project.end_date) {
      toast.error('Veuillez sélectionner une date de fin pour le projet.');
      setIsLoading(false);
      return;
    }
    if (new Date(project.start_date) >= new Date(project.end_date)) {
      toast.error('La date de fin doit être postérieure à la date de début.');
      setIsLoading(false);
      return;
    }
  
    try {
      // Récupérer l'utilisateur actuel via l'API
      const userResponse = await api.get('user/profile');
      const currentUser = userResponse.data;
      setCurrentUserEmail(currentUser.email);
      console.log('🧑‍💼 Utilisateur courant:', currentUser);
  
      if (!currentUser?.id) {
        toast.error('Utilisateur non identifié. Veuillez vous reconnecter.');
        setIsLoading(false);
        return;
      }

      // Vérifier si l'utilisateur a un profil freelance
      if (currentUser.user_type !== 'freelance') {
        toast.error('Seuls les freelances peuvent publier des projets.');
        setIsLoading(false);
        return;
      }

      // Récupérer le profil freelance
      const profileResponse = await api.get('freelance-profiles/my-profile');
      const userProfile = profileResponse.data;
      console.log('👤 Profil utilisateur:', userProfile);

      if (!userProfile?.id) {
        toast.error('Profil utilisateur non trouvé. Veuillez d\'abord compléter votre profil dans la section "Mon Profil".');
        setIsLoading(false);
        // Rediriger vers la page de profil
        setTimeout(() => {
          navigate('/profile');
        }, 2000);
        return;
      }
  
      // Préparer les données du projet
      const projectData = {
        title: project.title,
        description: project.description,
        category_id: project.category_id,
        freelance_profile_id: userProfile.id,
        estimated_duration: project.estimated_duration || '1-2_mois',
        experience_level: project.experience_level || 'intermediaire',
        project_status: 'pending',
        technologies_used: project.technologies_used || [],
        deliverables: project.deliverables || '',
        budget_type: project.budget_type,
        budget_min: project.budget_type === 'fixed' ? project.budget_min || undefined : undefined,
        budget_max: project.budget_type === 'fixed' ? project.budget_max || undefined : undefined,
        hourly_rate_min: project.budget_type === 'hourly' ? project.hourly_rate_min || undefined : undefined,
        hourly_rate_max: project.budget_type === 'hourly' ? project.hourly_rate_max || undefined : undefined,
        start_date: project.start_date || undefined,
        end_date: project.end_date || undefined,
      };
  
      console.log('📤 Données envoyées au backend:', projectData);
  
      // Soumettre le projet
      const response = await api.post('/projects', projectData);
      console.log('✅ Réponse du serveur:', response.data);
  
      toast.success('Projet créé avec succès !');
      navigate(`/project/${response.data.id}`);
    } catch (error) {
      console.error('❌ Erreur lors de la soumission:', error);
      console.error('📋 Détails de l\'erreur:', {
        status: error.response?.status,
        message: error.response?.data?.message,
        errors: error.response?.data?.errors,
        data: error.response?.data
      });
  
      const status = error.response?.status;
      const errorMessage = error.response?.data?.message || 'Erreur de validation.';
      const errors = error.response?.data?.errors || {};
  
      if (status === 401) {
        toast.error('Utilisateur non authentifié. Redirection...');
      } else if (status === 409) {
        const errorData = error.response?.data;
        if (errorData?.email_verification_required) {
          setShowEmailVerification(true);
        } else {
          toast.error('Conflit détecté. Vérifiez les données du projet.');
        }
        console.error('Conflit 409:', error.response?.data);
      } else if (status === 422) {
        if (errors.category_id || errorMessage.includes('category_id')) {
          toast.error('Catégorie invalide. Contactez un admin.');
        } else if (errors.user_id || errorMessage.includes('user_id')) {
          toast.error('Identifiant utilisateur invalide.');
        } else if (errors.title || errorMessage.includes('title')) {
          toast.error('Titre invalide ou trop court.');
        } else if (errors.description || errorMessage.includes('description')) {
          toast.error('Description invalide ou trop courte.');
        } else if (errors.freelance_profile_id || errorMessage.includes('freelance_profile_id')) {
          toast.error('Profil client requis pour poster un projet.');
        } else {
          toast.error(errorMessage);
        }
      } else if (status === 404) {
        toast.error('Ressource non trouvée. Redirection...');
        navigate('/dashboard');
      } else {
        toast.error('Erreur inattendue. Vérifiez la console.');
      }
    } finally {
      setIsLoading(false);
    }
  }, [project, navigate]);

  const suggestedSkills = [
    'React', 'JavaScript', 'Node.js', 'Python', 'Laravel',
    'UI/UX Design', 'Figma', 'WordPress', 'SEO', 'Marketing'
  ];

  // Vérification des dépendances
  if (!Header || !toast || !ArrowLeft) {
    console.error('Dépendances manquantes dans PostProjectPage');
    return <div className="text-center text-red-500 p-4">Erreur de chargement de la page. Veuillez réessayer.</div>;
  }

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
        <div className="absolute inset-0 bg-gradient-to-tr from-pink-500/20 via-purple-500/20 to-cyan-500/20"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-to-r from-pink-500 to-indigo-500 rounded-xl mix-blend-multiply filter blur-3xl opacity-70 animate-pulse"></div>
          <div className="absolute top-40 right-20 w-80 h-80 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl mix-blend-multiply filter blur-3xl opacity-60 animate-pulse"></div>
          <div className="absolute bottom-20 left-1/2 w-64 h-64 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-xl mix-blend-multiply filter blur-3xl opacity-50 animate-pulse"></div>
        </div>
      </div>

      <div className="relative z-10">
        <Header />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center space-x-4 mb-8">
            <button
              onClick={() => navigate('/dashboard')}
              className="flex items-center space-x-2 text-white/80 hover:text-white transition-colors group"
            >
              <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              <span>Retour</span>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-10">
            <div className="text-center mb-12">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <Sparkles className="h-6 w-6 text-yellow-400 animate-pulse" />
                <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-100 to-indigo-200 bg-clip-text text-transparent">
                  Décrivez votre projet
                </h1>
                <Sparkles className="h-6 w-6 text-indigo-400 animate-pulse" />
              </div>
              <h2 className="text-3xl md:text-5xl font-extrabold bg-gradient-to-r from-pink-500 via-purple-600 to-indigo-600 bg-clip-text text-transparent mb-4">
                Nous le réalisons.
              </h2>
              <p className="text-white/80 text-base md:text-lg max-w-2xl mx-auto">
                Fournissez des détails clairs pour attirer les meilleurs talents. Plus c’est précis, mieux c’est.
              </p>
            </div>

            <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-xl p-8 border border-white/10">
              <div className="space-y-8">
                <div>
                  <label className="block text-lg font-semibold text-gray-800 mb-2">
                    Nom du projet
                  </label>
                  <input
                    type="text"
                    required
                    value={project.title}
                    onChange={(e) => handleInputChange('title', e.target.value)}
                    onFocus={() => console.log('Champ title focus')} // Débogage
                    className="w-full px-5 py-3 text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 bg-white/90"
                    placeholder="Ex. : Plateforme NAVIA"
                  />
                </div>

                <div>
                  <label className="block text-lg font-semibold text-gray-800 mb-2">
                    Description du projet
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={project.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    className="w-full px-5 py-3 text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 bg-white/90 resize-y"
                    placeholder="Ex. : Plateforme de location de yachts, voitures et d’appartements..."
                  />
                </div>

                <div>
                  <label className="block text-lg font-semibold text-gray-800 mb-2">
                    Catégorie du projet
                  </label>
                  <select
                    required
                    value={project.category_id}
                    onChange={(e) => handleInputChange('category_id', e.target.value)}
                    className="w-full px-5 py-3 text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 bg-white/90"
                  >
                    <option value="">Sélectionnez une catégorie</option>
                    {categories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-lg font-semibold text-gray-800 mb-2">
                    Compétences requises
                  </label>
                  <p className="text-gray-600 text-sm mb-3">
                    Ajoutez jusqu’à 5 compétences clés pour votre projet.
                  </p>
                  
                  <div className="flex space-x-2 mb-4">
                    <input
                      type="text"
                      value={newSkill}
                      onChange={handleNewSkillChange}
                      className="flex-1 px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                      placeholder="Ex. : React, Laravel..."
                      onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                    />
                    <button
                      type="button"
                      onClick={addSkill}
                      className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-300 hover:scale-105 shadow-md"
                    >
                      <Plus className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies_used.map((skill, index) => (
                      <span key={index} className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-3 py-1.5 rounded-full text-sm flex items-center space-x-1 shadow-sm">
                        <span>{skill}</span>
                        <button
                          type="button"
                          onClick={() => removeSkill(skill)}
                          className="text-white/80 hover:text-white"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </span>
                    ))}
                  </div>

                  <div>
                    <p className="text-sm text-gray-600 mb-2">Suggestions :</p>
                    <div className="flex flex-wrap gap-2">
                      {suggestedSkills.map((skill, index) => (
                        <button
                          key={index}
                          type="button"
                          onClick={() => {
                            if (!project.technologies_used.includes(skill)) {
                              setProject(prev => ({
                                ...prev,
                                technologies_used: [...prev.technologies_used, skill]
                              }));
                            }
                          }}
                          className="text-indigo-600 hover:text-indigo-800 text-sm font-medium hover:underline"
                        >
                          {skill}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-sm text-gray-500 mt-2">
                    {project.technologies_used.length}/5 compétences sélectionnées
                  </p>
                </div>

                <div>
                  <label className="block text-lg font-semibold text-gray-800 mb-2">
                    Livrables du projet
                  </label>
                  <textarea
                    rows={4}
                    value={project.deliverables}
                    onChange={(e) => handleInputChange('deliverables', e.target.value)}
                    className="w-full px-5 py-3 text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 bg-white/90 resize-y"
                    placeholder="Ex. : Application mobile complète avec documentation, code source, guide d'utilisation..."
                  />
                  <p className="text-sm text-gray-600 mt-2">
                    Décrivez précisément ce qui sera livré à la fin du projet.
                  </p>
                </div>

                <div>
                  <label className="block text-lg font-semibold text-gray-800 mb-2">
                    Durée estimée du projet
                  </label>
                  <select
                    value={project.estimated_duration}
                    onChange={(e) => handleInputChange('estimated_duration', e.target.value)}
                    className="w-full px-5 py-3 text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 bg-white/90"
                  >
                    <option value="moins_1_semaine">Moins d'1 semaine</option>
                    <option value="1-2_semaines">1-2 semaines</option>
                    <option value="2-4_semaines">2-4 semaines</option>
                    <option value="1-2_mois">1-2 mois</option>
                    <option value="2-3_mois">2-3 mois</option>
                    <option value="3-6_mois">3-6 mois</option>
                    <option value="plus_6_mois">Plus de 6 mois</option>
                  </select>
                </div>

                <div>
                  <label className="block text-lg font-semibold text-gray-800 mb-2">
                    Niveau d'expérience requis
                  </label>
                  <select
                    value={project.experience_level}
                    onChange={(e) => handleInputChange('experience_level', e.target.value)}
                    className="w-full px-5 py-3 text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 bg-white/90"
                  >
                    <option value="debutant">Débutant</option>
                    <option value="intermediaire">Intermédiaire</option>
                    <option value="expert">Expert</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-lg font-semibold text-gray-800 mb-2">
                      Date de début souhaitée
                    </label>
                    <input
                      type="date"
                      value={project.start_date}
                      onChange={(e) => handleInputChange('start_date', e.target.value)}
                      className="w-full px-5 py-3 text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 bg-white/90"
                    />
                  </div>
                  <div>
                    <label className="block text-lg font-semibold text-gray-800 mb-2">
                      Date de fin souhaitée
                    </label>
                    <input
                      type="date"
                      value={project.end_date}
                      onChange={(e) => handleInputChange('end_date', e.target.value)}
                      className="w-full px-5 py-3 text-lg border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all duration-300 bg-white/90"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-lg font-semibold text-gray-800 mb-4">
                    Budget estimé
                  </label>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    <div 
                      className={`border-2 rounded-xl p-5 cursor-pointer transition-all duration-300 ${
                        project.budget_type === 'fixed' 
                          ? 'border-indigo-500 bg-indigo-50 shadow-md' 
                          : 'border-gray-200 hover:border-indigo-300 hover:shadow-sm'
                      }`}
                      onClick={() => handleInputChange('budget_type', 'fixed')}
                    >
                      <div className="flex items-center space-x-2">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          project.budget_type === 'fixed' ? 'border-indigo-500 bg-indigo-500' : 'border-gray-300'
                        }`}>
                          {project.budget_type === 'fixed' && <div className="w-2.5 h-2.5 bg-white rounded-full"></div>}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800">Prix fixe</h3>
                          <p className="text-sm text-gray-600">Paiement unique après livraison.</p>
                        </div>
                      </div>
                    </div>
                    
                    <div 
                      className={`border-2 rounded-xl p-5 cursor-pointer transition-all duration-300 ${
                        project.budget_type === 'hourly' 
                          ? 'border-indigo-500 bg-indigo-50 shadow-md' 
                          : 'border-gray-200 hover:border-indigo-300 hover:shadow-sm'
                      }`}
                      onClick={() => handleInputChange('budget_type', 'hourly')}
                    >
                      <div className="flex items-center space-x-2">
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          project.budget_type === 'hourly' ? 'border-indigo-500 bg-indigo-500' : 'border-gray-300'
                        }`}>
                          {project.budget_type === 'hourly' && <div className="w-2.5 h-2.5 bg-white rounded-full"></div>}
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-800">Tarif horaire</h3>
                          <p className="text-sm text-gray-600">Paiement basé sur les heures travaillées.</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {project.budget_type === 'fixed' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Budget minimum (FCFA)
                        </label>
                        <input
                          type="number"
                          required
                          value={project.budget_min}
                          onChange={(e) => handleInputChange('budget_min', e.target.value)}
                          className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                          placeholder="25000"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Budget maximum (FCFA)
                        </label>
                        <input
                          type="number"
                          required
                          value={project.budget_max}
                          onChange={(e) => handleInputChange('budget_max', e.target.value)}
                          className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                          placeholder="75000"
                        />
                      </div>
                    </div>
                  )}

                  {project.budget_type === 'hourly' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Tarif horaire minimum (FCFA)
                        </label>
                        <input
                          type="number"
                          required
                          value={project.hourly_rate_min}
                          onChange={(e) => handleInputChange('hourly_rate_min', e.target.value)}
                          className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                          placeholder="2500"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Tarif horaire maximum (FCFA)
                        </label>
                        <input
                          type="number"
                          required
                          value={project.hourly_rate_max}
                          onChange={(e) => handleInputChange('hourly_rate_max', e.target.value)}
                          className="w-full px-4 py-2.5 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                          placeholder="7500"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className="text-center">
              <button
                type="submit"
                disabled={
                  isLoading || 
                  !project.title.trim() || 
                  !project.description.trim() || 
                  !project.deliverables.trim() || 
                  !project.start_date || 
                  !project.end_date
                }
                className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 text-white text-lg font-bold py-4 px-12 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center space-x-2 mx-auto"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Publication en cours...</span>
                  </>
                ) : (
                  <>
                    <Rocket className="h-5 w-5" />
                    <span>Publier le projet</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
      
      <EmailVerificationModal
        isOpen={showEmailVerification}
        onClose={() => setShowEmailVerification(false)}
        userEmail={currentUserEmail}
      />
    </div>
  );
};

export default PostProjectPage;