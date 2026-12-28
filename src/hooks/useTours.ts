import { useState, useEffect, useCallback } from 'react';
import { TourPackage } from '@/types/tour';
import { defaultTours } from '@/data/tours';
import { apiFetch } from '@/lib/api';

export const useTours = () => {
  const [tours, setTours] = useState<TourPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchTours = useCallback(async () => {
    try {
      setLoading(true);
      const data = await apiFetch<TourPackage[]>('/api/tours');
      setTours(data);
      setError(null);
    } catch (err) {
      console.error('Failed to load tours from API, using defaults:', err);
      setTours(defaultTours);
      setError(err instanceof Error ? err.message : 'Failed to load tours');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTours();
  }, [fetchTours]);

  const addTour = async (tour: TourPackage) => {
    const created = await apiFetch<TourPackage>('/api/tours', {
      method: 'POST',
      body: JSON.stringify(tour),
    });
    setTours(prev => [...prev, created]);
    return created;
  };

  const updateTour = async (id: string, updatedTour: Partial<TourPackage>) => {
    const updated = await apiFetch<TourPackage>(`/api/tours/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(updatedTour),
    });
    setTours(prev => prev.map(tour => (tour.id === id ? updated : tour)));
    return updated;
  };

  const deleteTour = async (id: string) => {
    await apiFetch<void>(`/api/tours/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    setTours(prev => prev.filter(tour => tour.id !== id));
  };

  return {
    tours,
    loading,
    error,
    refreshTours: fetchTours,
    addTour,
    updateTour,
    deleteTour,
  };
};
