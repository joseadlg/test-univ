import React from 'react';
import { Users, GraduationCap, DollarSign, BookOpen, TrendingUp, AlertTriangle } from 'lucide-react';

export default function AdminDashboard() {
  const stats = [
    {
      title: 'Total Estudiantes',
      value: '1,247',
      change: '+5.2%',
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      title: 'Materias Activas',
      value: '86',
      change: '+2.1%',
      icon: BookOpen,
      color: 'bg-green-500',
    },
    {
      title: 'Pagos Pendientes',
      value: '$125,430',
      change: '-8.3%',
      icon: DollarSign,
      color: 'bg-[#a10101]',
    },
    {
      title: 'Promedio General',
      value: '8.4',
      change: '+0.3%',
      icon: GraduationCap,
      color: 'bg-purple-500',
    },
  ];

  const recentActivity = [
    { action: 'Nuevo estudiante registrado', student: 'María González', time: 'Hace 2 horas' },
    { action: 'Calificación actualizada', student: 'Carlos Ruiz', time: 'Hace 3 horas' },
    { action: 'Pago procesado', student: 'Ana López', time: 'Hace 4 horas' },
    { action: 'Inscripción completada', student: 'Luis Martínez', time: 'Hace 5 horas' },
  ];

  const pendingTasks = [
    { task: 'Revisar solicitudes de inscripción', count: 12, urgent: true },
    { task: 'Aprobar cambios de horario', count: 8, urgent: false },
    { task: 'Procesar reembolsos', count: 3, urgent: true },
    { task: 'Actualizar calendario académico', count: 1, urgent: false },
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Panel de Administración</h1>
        <p className="text-gray-600">Resumen general del sistema académico</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className={`${stat.color} rounded-lg p-3 mr-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                  <div className="flex items-center">
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <span className={`ml-2 text-xs font-medium ${
                      stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stat.change}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Actividad Reciente</h3>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{activity.action}</p>
                  <p className="text-sm text-gray-600">{activity.student}</p>
                </div>
                <span className="text-xs text-gray-500">{activity.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Tasks */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Tareas Pendientes</h3>
          <div className="space-y-3">
            {pendingTasks.map((task, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  {task.urgent && (
                    <AlertTriangle className="w-4 h-4 text-red-500 mr-2" />
                  )}
                  <span className="font-medium text-gray-900">{task.task}</span>
                </div>
                <span className="bg-[#a10101] text-white text-xs px-2 py-1 rounded-full">
                  {task.count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Acciones Rápidas</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <button className="p-4 bg-blue-50 hover:bg-blue-100 rounded-lg text-center transition-colors">
            <Users className="w-6 h-6 text-blue-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-blue-900">Gestionar Estudiantes</span>
          </button>
          <button className="p-4 bg-green-50 hover:bg-green-100 rounded-lg text-center transition-colors">
            <BookOpen className="w-6 h-6 text-green-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-green-900">Crear Materia</span>
          </button>
          <button className="p-4 bg-purple-50 hover:bg-purple-100 rounded-lg text-center transition-colors">
            <GraduationCap className="w-6 h-6 text-purple-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-purple-900">Subir Calificaciones</span>
          </button>
          <button className="p-4 bg-red-50 hover:bg-red-100 rounded-lg text-center transition-colors">
            <TrendingUp className="w-6 h-6 text-red-600 mx-auto mb-2" />
            <span className="text-sm font-medium text-red-900">Ver Reportes</span>
          </button>
        </div>
      </div>
    </div>
  );
}