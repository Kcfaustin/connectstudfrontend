import React, { useState, useEffect } from 'react';
import Header from '../components/shared/Header';
import BrowseHeader from '../components/browse/BrowseHeader';
import BrowseTabs from '../components/browse/BrowseTabs';
import ProjectCard from '../components/browse/ProjectCard';
import FreelancerCard from '../components/browse/FreelancerCard';
import api from '../axios';
import { toast } from 'react-toastify';

const BrowsePage = () => {
  const [selectedTab, setSelectedTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [freelancers, setFreelancers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({
    page: 1,
    per_page: 10,
    total: 0
  });

  const fetchPublicProjects = async () => {
    try {
      setLoading(true);
      const response = await api.get('/projects/public', {
        params: {
          page: pagination.page,
          per_page: pagination.per_page
        }
      });
      
      setProjects(response.data.data);
      setPagination({
        page: response.data.meta.current_page,
        per_page: response.data.meta.per_page,
        total: response.data.meta.total
      });
    } catch (error) {
      toast.error("Erreur lors du chargement des projets");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFreelancers = async () => {
    try {
      setLoading(true);
      // Remplacez par votre endpoint API pour les freelancers
      const response = await api.get('/freelancers', {
        params: {
          page: pagination.page,
          per_page: pagination.per_page
        }
      });
      
      console.log('Données reçues de l\'API freelancers:', response.data);
      setFreelancers(response.data.data || []);
      setPagination({
        page: response.data.current_page || 1,
        per_page: response.data.per_page || 15,
        total: response.data.total || 0
      });
    } catch (error) {
      toast.error("Erreur lors du chargement des freelancers");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (selectedTab === 'projects') {
      fetchPublicProjects();
    } else {
      fetchFreelancers();
    }
  }, [selectedTab, pagination.page]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <BrowseHeader />
      <BrowseTabs selectedTab={selectedTab} onTabChange={setSelectedTab} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {selectedTab === 'projects' ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Meilleurs résultats</h2>
                <p className="text-sm text-gray-600">
                  {projects.length > 0 
                    ? `1-${projects.length} sur ${pagination.total} résultats`
                    : 'Aucun projet trouvé'}
                </p>
              </div>
              <div className="flex items-center space-x-4">
                <label className="flex items-center text-sm text-gray-600">
                  <input type="checkbox" className="rounded border-gray-300 mr-2" />
                  Recevoir des alertes pour cette recherche
                </label>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Trier par</span>
                  <select className="border border-gray-300 rounded px-3 py-1 text-sm">
                    <option>Plus récent</option>
                    <option>Budget: Croissant</option>
                    <option>Budget: Décroissant</option>
                  </select>
                </div>
              </div>
            </div>

            {loading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              </div>
            ) : (
              <div className="space-y-6">
                {projects.map((project) => (
                  <ProjectCard key={project.id} project={project} />
                ))}
              </div>
            )}
          </>
        ) : (
          <>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-semibold text-gray-900">Freelancers étudiants disponibles</h2>
                <p className="text-sm text-gray-600">1-{freelancers.length} sur {freelancers.length} freelancers</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-sm text-gray-600">Trier par</span>
                <select className="border border-gray-300 rounded px-3 py-1 text-sm">
                  <option>Pertinence</option>
                  <option>Note</option>
                  <option>Tarif horaire</option>
                </select>
              </div>
            </div>

            {loading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {freelancers.map((freelancer) => (
                  <FreelancerCard key={freelancer.id} freelancer={freelancer} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default BrowsePage;