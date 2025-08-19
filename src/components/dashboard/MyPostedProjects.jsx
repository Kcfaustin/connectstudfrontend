import React, { useState, useEffect } from 'react';
import { Calendar, DollarSign, User, Eye, Edit, Trash2, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import api from '../../axios';

const MyPostedProjects = () => {
  const navigate = useNavigate();
  const [postedProjects, setPostedProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPostedProjects = async () => {
      try {
        const response = await api.get('/projects');
        setPostedProjects(response.data.data);
      } catch (error) {
        toast.error("Erreur lors du chargement des projets");
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchPostedProjects();
  }, []);

  const handleViewProject = (projectId) => {
    navigate(`/project/${projectId}`);
  };

  const handleDeleteProject = async (projectId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer ce projet ?')) {
      try {
        await api.delete(`/projects/${projectId}`);
        setPostedProjects(prev => prev.filter(p => p.id !== projectId));
        toast.success('Projet supprimé avec succès');
      } catch (error) {
        toast.error("Erreur lors de la suppression");
        console.error(error);
      }
    }
  };

  const getStatusBadge = (project) => {
    const bids = project.proposals_count || 0;
    if (bids === 0) {
      return <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs">En attente</span>;
    } else if (bids < 5) {
      return <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs">Actif</span>;
    } else {
      return <span className="bg-green-100 text-green-800 px-2 py-1 rounded-full text-xs">Populaire</span>;
    }
  };

  const formatBudget = (project) => {
    if (project.budget_type === 'fixed') {
      return `${project.budget_min} – ${project.budget_max} FCFA`;
    } else {
      return `${project.hourly_rate_min} – ${project.hourly_rate_max} FCFA/heure`;
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (postedProjects.length === 0) {
    return (
      <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-sm p-12 text-center">
        <div className="max-w-md mx-auto">
          <div className="bg-gray-100 rounded-full p-6 w-24 h-24 mx-auto mb-6 flex items-center justify-center">
            <FileText className="h-12 w-12 text-gray-400" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-4">
            Aucun projet posté
          </h3>
          <p className="text-gray-600 mb-8">
            Vous n'avez pas encore publié de projet. Commencez par créer votre premier projet pour trouver des freelancers talentueux.
          </p>
          <button
            onClick={() => navigate('/post-project')}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            Publier mon premier projet
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Mes projets postés</h2>
          <p className="text-gray-600">Gérez vos projets et consultez les candidatures</p>
        </div>
        <button
          onClick={() => navigate('/post-project')}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Nouveau projet
        </button>
      </div>

      <div className="grid gap-6">
        {postedProjects.map((project) => (
          <div key={project.id} className="bg-white/90 backdrop-blur-sm rounded-xl shadow-sm border p-6 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-lg font-semibold text-gray-900">{project.title}</h3>
                  {getStatusBadge(project)}
                </div>
                <p className="text-gray-600 mb-3 line-clamp-2">{project.description}</p>
                
                <div className="flex items-center space-x-6 text-sm text-gray-500 mb-4">
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>Publié {new Date(project.created_at).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <DollarSign className="h-4 w-4" />
                    <span>{formatBudget(project)}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <User className="h-4 w-4" />
                    <span>{project.proposals_count || 0} candidature(s)</span>
                  </div>
                </div>

                {project.technologies_used && project.technologies_used.length > 0 && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies_used.slice(0, 3).map((tech, index) => (
                      <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                        {tech}
                      </span>
                    ))}
                    {project.technologies_used.length > 3 && (
                      <span className="text-gray-500 text-xs">+{project.technologies_used.length - 3} autres</span>
                    )}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-200">
              <div className="text-sm text-gray-600">
                {project.proposals_count > 0 ? (
                  <span className="text-green-600 font-medium">
                    {project.proposals_count} candidature(s) reçue(s)
                  </span>
                ) : (
                  <span>En attente de candidatures</span>
                )}
              </div>
              
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleViewProject(project.id)}
                  className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 px-3 py-2 rounded-lg hover:bg-blue-50 transition-colors"
                >
                  <Eye className="h-4 w-4" />
                  <span>Voir</span>
                </button>
                <button
                  onClick={() => handleDeleteProject(project.id)}
                  className="flex items-center space-x-1 text-red-600 hover:text-red-700 px-3 py-2 rounded-lg hover:bg-red-50 transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Supprimer</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyPostedProjects;