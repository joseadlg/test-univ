import React from 'react';
import { BookOpen, Calendar, CreditCard, GraduationCap, Clock, AlertCircle } from 'lucide-react';

interface StudentDashboardProps {
  user: any;
}

export default function StudentDashboard({ user }: StudentDashboardProps) {
  const stats = [
    {
      title: 'Promedio General',
      value: '8.7',
      icon: GraduationCap,
      color: 'bg-green-500',
    },
    {
      title: 'Materias Actuales',
      value: '6',
      icon: BookOpen,
      color: 'bg-blue-500',
    },
    {
      title: 'Pagos Pendientes',
      value: '$2,500',
      icon: CreditCard,
      color: 'bg-[#a10101]',
    },
    {
      title: 'Próximo Examen',
      value: '3 días',
      icon: Clock,
      color: 'bg-orange-500',
    },
  ];

  const recentGrades = [
    { subject: 'Matemáticas III', grade: 9.2, date: '2024-01-15' },
    { subject: 'Programación Web', grade: 8.8, date: '2024-01-12' },
    { subject: 'Base de Datos', grade: 9.0, date: '2024-01-10' },
  ];

  const upcomingEvents = [
    { title: 'Examen Final - Matemáticas III', date: '2024-01-20', type: 'exam' },
    { title: 'Inscripciones Semestre Primavera', date: '2024-01-25', type: 'enrollment' },
    { title: 'Pago de Colegiatura', date: '2024-01-30', type: 'payment' },
  ];

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">¡Bienvenido, {user.name}!</h1>
        <p className="text-gray-600">Aquí tienes un resumen de tu actividad académica</p>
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
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Grades */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Calificaciones Recientes</h3>
          <div className="space-y-3">
            {recentGrades.map((grade, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">{grade.subject}</p>
                  <p className="text-sm text-gray-600">{grade.date}</p>
                </div>
                <span className="text-lg font-bold text-[#a10101]">{grade.grade}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Próximos Eventos</h3>
          <div className="space-y-3">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="flex items-start p-3 bg-gray-50 rounded-lg">
                <div className="mr-3 mt-1">
                  {event.type === 'exam' && <GraduationCap className="w-5 h-5 text-[#a10101]" />}
                  {event.type === 'enrollment' && <BookOpen className="w-5 h-5 text-blue-500" />}
                  {event.type === 'payment' && <CreditCard className="w-5 h-5 text-orange-500" />}
                </div>
                <div>
                  <p className="font-medium text-gray-900">{event.title}</p>
                  <p className="text-sm text-gray-600">{event.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex items-center">
          <AlertCircle className="w-5 h-5 text-yellow-600 mr-3" />
          <div>
            <h4 className="text-sm font-medium text-yellow-800">Recordatorio de Pago</h4>
            <p className="text-sm text-yellow-700">
              Tu pago de colegiatura vence el 30 de enero. No olvides realizar tu pago a tiempo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}