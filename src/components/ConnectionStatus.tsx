import React from 'react';
import { CheckCircle, XCircle, Loader } from 'lucide-react';
import { useSupabaseConnection } from '../hooks/useSupabase';

export default function ConnectionStatus() {
  const { isConnected, isLoading, error } = useSupabaseConnection();

  if (isLoading) {
    return (
      <div className="flex items-center space-x-2 text-sm text-gray-600">
        <Loader className="w-4 h-4 animate-spin" />
        <span>Verificando conexión...</span>
      </div>
    );
  }

  if (isConnected) {
    return (
      <div className="flex items-center space-x-2 text-sm text-green-600">
        <CheckCircle className="w-4 h-4" />
        <span>Conectado a Supabase</span>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-2 text-sm text-red-600">
      <XCircle className="w-4 h-4" />
      <span>Desconectado - {error}</span>
    </div>
  );
}