import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, DollarSign, User, Clock, FileText, ArrowLeft, MessageSquare, CheckCircle } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../axios';

const ProjectDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        const response = await api.get(`/projects/${id}`);
        setProject(response.data);
        
        // Vérifier si l'utilisateur est le propriétaire du projet
        const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
        setIsOwner(response.data.freelance_profile_id === currentUser.id);
      } catch (error) {
        toast.error("Erreur lors du chargement du projet");
        console.error(error);
        navigate('/browse');
      } finally {
        setLoading(false);
      }
    };

    fetchProject();
  }, [id, navigate]);

  const formatBudget = () => {
    if (!project) return '';
    if (project.budget_type === 'fixed') {
      return `${project.budget_min} – ${project.budget_max} FCFA`;
    } else {
      return `${project.hourly_rate_min} – ${project.hourly_rate_max} FCFA/heure`;
    }
  };

  const formatDuration = (duration) => {
    const durations = {
      'less-than-week': 'Moins d\'une semaine',
      '1-2-weeks': '1-2 semaines',
      '2-4-weeks': '2-4 semaines',
      '1-2-months': '1-2 mois',
      '2-6-months': '2-6 mois',
      'more-than-6-months': 'Plus de 6 mois'
    };
    return durations[duration] || duration;
  };

  const formatExperienceLevel = (level) => {
    const levels = {
      'beginner': 'Débutant',
      'intermediaire': 'Intermédiaire',
      'avance': 'Avancé',
      'expert': 'Expert'
    };
    return levels[level] || level;
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="text-center py-12">
        <p>Projet non trouvé</p>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <button
        onClick={() => navigate(-1)}
        className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 mb-6"
      >
        <ArrowLeft className="h-5 w-5" />
        <span>Retour</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-sm p-8 mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{project.title}</h1>
            
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="flex items-center text-sm text-gray-600">
                <User className="h-4 w-4 mr-1" />
                Posté par {project.freelance?.name || 'Anonyme'}
              </span>
              <span className="flex items-center text-sm text-gray-600">
                <Calendar className="h-4 w-4 mr-1" />
                Publié le {new Date(project.created_at).toLocaleDateString()}
              </span>
              <span className="flex items-center text-sm text-gray-600">
                <Clock className="h-4 w-4 mr-1" />
                {formatDuration(project.estimated_duration)}
              </span>
            </div>

            <div className="prose max-w-none mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Description du projet</h3>
              <p className="text-gray-700 whitespace-pre-line">{project.description}</p>
            </div>

            {project.deliverables && (
              <div className="prose max-w-none mb-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-3">Livrables attendus</h3>
                <p className="text-gray-700 whitespace-pre-line">{project.deliverables}</p>
              </div>
            )}

            <div className="mb-8">
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Compétences requises</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies_used?.map((tech, index) => (
                  <span key={index} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h3 className="text-xl font-semibold text-gray-900 mb-4">À propos du client</h3>
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
                    <User className="h-8 w-8 text-gray-400" />
                  </div>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">{project.freelance?.name || 'Anonyme'}</h4>
                  <p className="text-gray-600 text-sm">
                    Membre depuis {new Date(project.freelance?.created_at || Date.now()).toLocaleDateString()}
                  </p>
                  <p className="text-gray-600 text-sm mt-2">
                    {project.freelance?.description || 'Aucune description fournie'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6 sticky top-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Détails du projet</h2>
            
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-500">Budget</h3>
                <p className="text-lg font-semibold text-gray-900">{formatBudget()}</p>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-500">Type de budget</h3>
                <p className="text-gray-900">
                  {project.budget_type === 'fixed' ? 'Prix fixe' : 'Tarif horaire'}
                </p>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-500">Niveau d'expérience</h3>
                <p className="text-gray-900">{formatExperienceLevel(project.experience_level)}</p>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-500">Durée estimée</h3>
                <p className="text-gray-900">{formatDuration(project.estimated_duration)}</p>
              </div>
              
              <div>
                <h3 className="text-sm font-medium text-gray-500">Statut</h3>
                <p className="text-gray-900 capitalize">{project.project_status}</p>
              </div>
            </div>

            {isOwner ? (
              <div className="mt-6 space-y-3">
                <button
                  onClick={() => navigate(`/edit-project/${project.id}`)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                >
                  Modifier le projet
                </button>
                <button
                  onClick={() => navigate('/messages')}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Voir les messages</span>
                </button>
              </div>
            ) : (
              <div className="mt-6 space-y-3">
                <button
                  onClick={() => navigate(`/apply-project/${project.id}`)}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  <CheckCircle className="h-5 w-5" />
                  <span>Postuler maintenant</span>
                </button>
                <button
                  onClick={() => navigate('/messages')}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  <MessageSquare className="h-4 w-4" />
                  <span>Contacter le client</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailPage;