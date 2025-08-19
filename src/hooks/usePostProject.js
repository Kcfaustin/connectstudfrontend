import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

export const usePostProject = () => {
  const navigate = useNavigate();
  
  const [project, setProject] = useState({
    title: '',
    category: '',
    duration: '',
    description: '',
    deliverables: '',
    experienceLevel: 'intermediate',
    budgetType: 'fixed',
    budgetMin: '',
    budgetMax: '',
    hourlyRateMin: '',
    hourlyRateMax: '',
    skills: []
  });

  const [newSkill, setNewSkill] = useState('');

  const handleInputChange = (field, value) => {
    setProject(prev => ({ ...prev, [field]: value }));
  };

  const addSkill = () => {
    if (newSkill.trim() && !project.skills.includes(newSkill.trim())) {
      setProject(prev => ({ ...prev, skills: [...prev.skills, newSkill.trim()] }));
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove) => {
    setProject(prev => ({ ...prev, skills: prev.skills.filter(skill => skill !== skillToRemove) }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Récupérer l'utilisateur actuel
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}');
    
    // Créer le projet avec un ID unique et les informations de base
    const newProject = {
      id: Date.now().toString(),
      ...project,
      budget: project.budgetType === 'fixed' 
        ? `${project.budgetMin} – ${project.budgetMax} FCFA`
        : `${project.hourlyRateMin} – ${project.hourlyRateMax} FCFA/heure`,
      rating: 0.0,
      reviews: 0,
      postedDate: 'Maintenant',
      bids: 0,
      averageBid: '0 FCFA',
      participants: [],
      status: 'open',
      createdBy: currentUser.email || 'anonymous',
      createdByName: `${currentUser.firstName || ''} ${currentUser.lastName || ''}`.trim() || 'Utilisateur',
      createdByType: currentUser.userType || 'client'
    };

    // Sauvegarder dans localStorage (simulation)
    const existingProjects = JSON.parse(localStorage.getItem('projects') || '[]');
    
    // Récupérer les projets de l'utilisateur actuel ou créer un tableau vide
    const userProjectsKey = `userProjects_${currentUser.email}`;
    const userProjects = JSON.parse(localStorage.getItem(userProjectsKey) || '[]');
    
    existingProjects.push(newProject);
    userProjects.push(newProject);
    
    localStorage.setItem('projects', JSON.stringify(existingProjects));
    localStorage.setItem(userProjectsKey, JSON.stringify(userProjects));

    console.log('Projet créé:', newProject);
    toast.success('Projet publié avec succès !');
    navigate('/browse');
  };

  return {
    project,
    newSkill,
    setNewSkill,
    handleInputChange,
    addSkill,
    removeSkill,
    handleSubmit
  };
};