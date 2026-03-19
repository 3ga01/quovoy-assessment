import { useState, useEffect } from 'react';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5001';

export function useLeads() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    search: '',
    status: '',
    sortBy: 'createdAt',
    order: 'desc'
  });

  const fetchLeads = async (isInitial = false) => {
    if (isInitial) setLoading(true);
    try {
      const queryParams = new URLSearchParams();
      if (filters.search) queryParams.append('search', filters.search);
      if (filters.status) queryParams.append('status', filters.status);
      if (filters.sortBy) queryParams.append('sortBy', filters.sortBy);
      if (filters.order) queryParams.append('order', filters.order);

      const response = await fetch(`${API_URL}/leads?${queryParams.toString()}`);
      if (!response.ok) throw new Error('Failed to fetch leads');
      const data = await response.json();
      setLeads(data);
    } catch (err) {
      setError('Failed to load leads. Make sure the backend is running.');
      console.error(err);
    } finally {
      if (isInitial) setLoading(false);
    }
  };

  const addLead = async (formData) => {
    setError('');
    try {
      const response = await fetch(`${API_URL}/leads`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to create lead');
      }

      const newLead = await response.json();
      setLeads((prev) => [newLead, ...prev]);
      return { success: true };
    } catch (err) {
      setError(err.message);
      console.error(err);
      return { success: false, error: err.message };
    }
  };

  const updateLead = async (id, formData) => {
    setError('');
    try {
      const response = await fetch(`${API_URL}/leads/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to update lead');
      }

      const updatedLead = await response.json();
      setLeads((prev) => prev.map((l) => (l._id === id ? updatedLead : l)));
      return { success: true };
    } catch (err) {
      setError(err.message);
      console.error(err);
      return { success: false, error: err.message };
    }
  };

  const deleteLead = async (id) => {
    setError('');
    try {
      const response = await fetch(`${API_URL}/leads/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to delete lead');
      }

      setLeads((prev) => prev.filter((l) => l._id !== id));
      return { success: true };
    } catch (err) {
      setError(err.message);
      console.error(err);
      return { success: false, error: err.message };
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchLeads(true);
    }, 300); // Debounce search
    return () => clearTimeout(timer);
  }, [filters.search, filters.status, filters.sortBy, filters.order]);

  return { 
    leads, 
    loading, 
    error, 
    filters, 
    setFilters, 
    addLead, 
    updateLead, 
    deleteLead, 
    refresh: fetchLeads 
  };
}
