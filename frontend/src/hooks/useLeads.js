import { useState, useEffect, useCallback } from 'react';
import api from '../api/axios';

export function useLeads(filters = {}) {
  const [leads,   setLeads]   = useState([]);
  const [total,   setTotal]   = useState(0);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams(
        Object.fromEntries(Object.entries(filters).filter(([, v]) => v))
      );
      const { data } = await api.get(`/leads?${params}`);
      setLeads(data.leads);
      setTotal(data.total);
    } catch (e) {
      setError(e.response?.data?.message || 'Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  }, [JSON.stringify(filters)]);

  useEffect(() => { fetchLeads(); }, [fetchLeads]);

  const updateStage = async (id, stage) => {
    await api.patch(`/leads/${id}/stage`, { stage });
    fetchLeads();
  };

  const addNote = async (id, text) => {
    const { data } = await api.post(`/leads/${id}/notes`, { text });
    return data.notes;
  };

  const createLead = async (payload) => {
    const { data } = await api.post('/leads', payload);
    fetchLeads();
    return data.lead;
  };

  const deleteLead = async (id) => {
    await api.delete(`/leads/${id}`);
    fetchLeads();
  };

  return { leads, total, loading, error, fetchLeads, updateStage, addNote, createLead, deleteLead };
}
