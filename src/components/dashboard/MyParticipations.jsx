import React, { useState, useEffect } from 'react';
import { Calendar, DollarSign, ExternalLink, X, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

const MyParticipations = () => {
  const navigate = useNavigate();
  const [participations, setParticipations] = useState([]);

  useEffect(() => {
    // Charger les participations de l'utilisateur actuel
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    const userParticipationsKey = `userParticipations_${currentUser.email}`;
    const userParticipations = JSON.parse(localStorage.getItem(userParticipationsKey) || '[]');
    setParticipations(userParticipations);
  }, []);

  const handleViewProject = (projectId) => {
    navigate(`/project/${projectId}`);
  };

  const handleWithdraw = (projectId) => {
    if (window.confirm('Êtes-vous sûr de vouloir vous retirer de ce projet ?')) {
      const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
      const userParticipationsKey = `userParticipations_${currentUser.email}`;
      
      // Supprimer la participation
      const updatedParticipations = participations.filter(p => p.projectId !== projectId);
      localStorage.setItem(userParticipationsKey, JSON.stringify(updatedParticipations));
      
      // Décrémenter le nombre de candidatures dans le projet
      const projects = JSON.parse(localStorage.getItem('projects') || '[]');
      const updatedProjects = projects.map(project => 
        project.id === projectId 
          ? { ...project, bids: Math.max(0, (parseInt(project.bids) || 0) - 1) }
          : project
      );
      localStorage.setItem('projects', JSON.stringify(updatedProjects));
      
      setParticipations(updatedParticipations);
      toast.success('Vous vous êtes retiré du projet avec succès');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'en_cours':
        return 'bg-blue-100 text-blue-800';
      case 'accepte':
        return 'bg-green-100 text-green-800';
      case 'refuse':
        return 'bg-red-100 text-red-800';
      case 'termine':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'en_cours':
        return 'En cours d\'évaluation';
      case 'accepte':
        return 'Candidature acceptée';
      case 'refuse':
        return 'Candidature refusée';
      case 'termine':
        return 'Projet terminé';
      default:
        return 'En attente';
    }
  };

  if (participations.length === 0) {
    return (
      <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-sm p-12 text-center">
        <div className="max-w-md mx-auto">
          <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
            <AlertCircle className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Aucune participation
          </h3>
          <p className="text-gray-600 mb-8">
            Vous n'avez pas encore postulé à des projets. Explorez les projets disponibles et commencez à construire votre portfolio.
          </p>
          <button
            onClick={() => navigate('/browse')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Parcourir les projets
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Mes participations</h2>
          <p className="text-gray-600">Projets auxquels vous avez postulé</p>
        </div>
        <button
          onClick={() => navigate('/browse')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Trouver plus de projets
        </button>
      </div>

      <div className="grid gap-6">
        {participations.map((participation) => (
          <div key={participation.projectId} className="bg-white/90 backdrop-blur-sm rounded-xl shadow-sm border p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{participation.projectTitle}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs ${getStatusColor(participation.status)}`}>
                    {getStatusText(participation.status)}
                  </span>
                </div>
                
                <div className="flex items-center space-x-6 text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>Postulé le {new Date(participation.participatedAt).toLocaleDateString('fr-FR')}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <DollarSign className="h-4 w-4" />
                    <span>{participation.projectBudget}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="text-sm text-gray-600">
                {participation.status === 'en_cours' && (
                  <span className="text-blue-600">En attente de la réponse du client</span>
                )}
                {participation.status === 'accepte' && (
                  <span className="text-green-600 font-medium">Félicitations ! Votre candidature a été acceptée</span>
                )}
                {participation.status === 'refuse' && (
                  <span className="text-red-600">Candidature non retenue cette fois</span>
                )}
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleViewProject(participation.projectId)}
                  className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>Voir le projet</span>
                </button>
                
                {participation.status === 'en_cours' && (
                  <button
                    onClick={() => handleWithdraw(participation.projectId)}
                    className="flex items-center space-x-1 text-red-600 hover:text-red-700 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
                  >
                    <X className="h-4 w-4" />
                    <span>Se retirer</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyParticipations;