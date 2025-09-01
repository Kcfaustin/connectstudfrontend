import { useState, useEffect, useCallback } from 'react';
import api from '../axios';

export const useMessages = (conversationId) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sending, setSending] = useState(false);

  const fetchMessages = useCallback(async () => {
    if (!conversationId) return;
    
    setLoading(true);
    setError(null);
    try {
      const response = await api.get(`/conversations/${conversationId}/messages`);
      setMessages(response.data.data || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors du chargement des messages');
      console.error('Erreur fetchMessages:', err);
    } finally {
      setLoading(false);
    }
  }, [conversationId]);

  const sendMessage = useCallback(async (content, type = 'text') => {
    if (!conversationId || !content.trim()) return;
    
    setSending(true);
    try {
      const messageData = {
        content,
        type
      };
      
      const response = await api.post(`/conversations/${conversationId}/messages`, messageData);
      const newMessage = response.data.data;
      
      setMessages(prev => [...prev, newMessage]);
      return newMessage;
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de l\'envoi du message');
      throw err;
    } finally {
      setSending(false);
    }
  }, [conversationId]);

  const markAsRead = useCallback(async () => {
    if (!conversationId) return;
    
    try {
      await api.post(`/conversations/${conversationId}/mark-as-read`);
    } catch (err) {
      console.error('Erreur markAsRead:', err);
    }
  }, [conversationId]);

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  return {
    messages,
    loading,
    error,
    sending,
    fetchMessages,
    sendMessage,
    markAsRead
  };
};
