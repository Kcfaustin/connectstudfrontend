import { useState, useEffect, useCallback } from 'react';
import api from '../axios';

export const useConversations = () => {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchConversations = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await api.get('/conversations');
      setConversations(response.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors du chargement des conversations');
      console.error('Erreur fetchConversations:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const createConversation = useCallback(async (participantId) => {
    try {
      const response = await api.post('/conversations', {
        participant_id: participantId
      });
      const newConversation = response.data.data;
      setConversations(prev => [newConversation, ...prev]);
      return newConversation;
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de la création de la conversation');
      throw err;
    }
  }, []);

  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  return {
    conversations,
    loading,
    error,
    fetchConversations,
    createConversation
  };
};
