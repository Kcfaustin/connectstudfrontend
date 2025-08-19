import { useState } from 'react';
import { toast } from 'react-toastify';
import api from '../axios';

export const useProjects = () => {
  const [loading, setLoading] = useState(false);
  
  const createProject = async (projectData) => {
    try {
      setLoading(true);
      const response = await api.post('/projects', projectData);
      toast.success('Projet créé avec succès');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Erreur lors de la création");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getProject = async (id) => {
    try {
      setLoading(true);
      const response = await api.get(`/projects/${id}`);
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Erreur lors du chargement");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const updateProject = async (id, projectData) => {
    try {
      setLoading(true);
      const response = await api.put(`/projects/${id}`, projectData);
      toast.success('Projet mis à jour');
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Erreur lors de la mise à jour");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const deleteProject = async (id) => {
    try {
      setLoading(true);
      await api.delete(`/projects/${id}`);
      toast.success('Projet supprimé');
    } catch (error) {
      toast.error(error.response?.data?.message || "Erreur lors de la suppression");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const publishProject = async (id) => {
    try {
      setLoading(true);
      await api.post(`/projects/${id}/publish`);
      toast.success('Projet publié');
    } catch (error) {
      toast.error(error.response?.data?.message || "Erreur lors de la publication");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const getPublicProjects = async (params = {}) => {
    try {
      setLoading(true);
      const response = await api.get('/projects/public', { params });
      return response.data;
    } catch (error) {
      toast.error(error.response?.data?.message || "Erreur lors du chargement");
      throw error;
    } finally {
      setLoading(false);
    }
  };

  return {
    loading,
    createProject,
    getProject,
    updateProject,
    deleteProject,
    publishProject,
    getPublicProjects
  };
};