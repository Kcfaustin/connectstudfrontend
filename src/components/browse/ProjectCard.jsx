import React from 'react';
import { Star, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ProjectCard = ({ project }) => {
  const navigate = useNavigate();

  const handleProjectClick = () => {
    navigate(`/project/${project.id}`);
  };

  const formatBudget = () => {
    if (project.budget_type === 'fixed') {
      return `${project.budget_min} – ${project.budget_max} FCFA`;
    } else {
      return `${project.hourly_rate_min} – ${project.hourly_rate_max} FCFA/heure`;
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 
            className="text-lg font-semibold text-blue-600 hover:text-blue-700 cursor-pointer mb-2"
            onClick={handleProjectClick}
          >
            {project.title}
          </h3>
          <p className="text-sm text-gray-600 mb-3">Budget {formatBudget()}</p>
          <p className="text-gray-700 mb-4 line-clamp-3">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2 mb-4">
            {project.technologies_used?.map((tech, index) => (
              <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                {tech}
              </span>
            ))}
          </div>
          <div className="flex items-center space-x-4 text-sm text-gray-500">
            <span>{project.category?.name || 'Non spécifié'}</span>
            <span>{new Date(project.created_at).toLocaleDateString()}</span>
          </div>
        </div>
        <div className="text-right ml-6">
          <div className="text-lg font-semibold text-gray-900">
            {project.proposals_count || 0} candidatures
          </div>
          <div className="text-lg font-bold text-gray-900">
            {project.average_offer || '0 FCFA'}
          </div>
          <div className="text-xs text-gray-500">candidature moyenne</div>
          <button className="mt-3">
            <Heart className="h-5 w-5 text-gray-400 hover:text-red-500" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;