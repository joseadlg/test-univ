import { useState, useEffect } from 'react';
import { supabase, testConnection } from '../lib/supabase';

export const useSupabaseConnection = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const checkConnection = async () => {
      try {
        setIsLoading(true);
        const connected = await testConnection();
        setIsConnected(connected);
        setError(connected ? null : 'No se pudo conectar a Supabase');
      } catch (err) {
        setIsConnected(false);
        setError('Error al verificar la conexión con Supabase');
      } finally {
        setIsLoading(false);
      }
    };

    checkConnection();
  }, []);

  return { isConnected, isLoading, error };
};

// Hook para operaciones de base de datos
export const useSupabaseQuery = () => {
  const executeQuery = async (query: () => Promise<any>) => {
    try {
      const result = await query();
      return { data: result.data, error: result.error };
    } catch (error) {
      console.error('Supabase query error:', error);
      return { data: null, error: error.message };
    }
  };

  return { executeQuery };
};