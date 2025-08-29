import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, GraduationCap, AlertCircle, Coffee } from 'lucide-react';

export default function Calendar() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const events = [
    {
      id: '1',
      title: 'Examen Final - Matemáticas III',
      date: '2024-01-20',
      type: 'exam',
      description: 'Examen final de la materia Matemáticas III en el Aula A-201',
      time: '10:00 AM'
    },
    {
      id: '2',
      title: 'Inscripciones Semestre Primavera',
      date: '2024-01-25',
      type: 'enrollment',
      description: 'Inicio del período de inscripciones para el semestre primavera 2024',
      time: '8:00 AM'
    },
    {
      id: '3',
      title: 'Día Festivo - Año Nuevo',
      date: '2024-01-01',
      type: 'holiday',
      description: 'No hay clases por celebración de Año Nuevo',
      time: 'Todo el día'
    },
    {
      id: '4',
      title: 'Examen Parcial - Programación Web',
      date: '2024-01-15',
      type: 'exam',
      description: 'Segundo examen parcial de Programación Web',
      time: '2:00 PM'
    },
    {
      id: '5',
      title: 'Conferencia: Inteligencia Artificial',
      date: '2024-01-30',
      type: 'event',
      description: 'Conferencia magistral sobre tendencias en IA',
      time: '4:00 PM'
    },
    {
      id: '6',
      title: 'Fin de Exámenes Finales',
      date: '2024-01-31',
      type: 'exam',
      description: 'Última fecha para exámenes finales del semestre',
      time: '6:00 PM'
    }
  ];

  const getMonthName = (date: Date) => {
    return date.toLocaleDateString('es-MX', { month: 'long', year: 'numeric' });
  };

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    // Add empty cells for days before the month starts
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    // Add days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getEventsForDate = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    return events.filter(event => event.date === dateString);
  };

  const navigateMonth = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'exam':
        return <GraduationCap className="w-3 h-3" />;
      case 'enrollment':
        return <CalendarIcon className="w-3 h-3" />;
      case 'holiday':
        return <Coffee className="w-3 h-3" />;
      case 'event':
        return <AlertCircle className="w-3 h-3" />;
      default:
        return <CalendarIcon className="w-3 h-3" />;
    }
  };

  const getEventColor = (type: string) => {
    switch (type) {
      case 'exam':
        return 'bg-red-100 text-red-800';
      case 'enrollment':
        return 'bg-blue-100 text-blue-800';
      case 'holiday':
        return 'bg-green-100 text-green-800';
      case 'event':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const days = getDaysInMonth(currentDate);
  const today = new Date();
  const selectedDateEvents = selectedDate ? getEventsForDate(selectedDate) : [];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Calendario Académico</h1>
        <p className="text-gray-600">Fechas importantes y eventos universitarios</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow-sm border border-gray-200">
          {/* Calendar Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 capitalize">
              {getMonthName(currentDate)}
            </h3>
            <div className="flex space-x-2">
              <button
                onClick={() => navigateMonth('prev')}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => navigateMonth('next')}
                className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Days of week header */}
          <div className="grid grid-cols-7 border-b border-gray-200">
            {['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'].map(day => (
              <div key={day} className="p-3 text-center text-sm font-medium text-gray-600 bg-gray-50">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Grid */}
          <div className="grid grid-cols-7">
            {days.map((day, index) => {
              if (!day) {
                return <div key={index} className="h-24 border-r border-b border-gray-200"></div>;
              }

              const isToday = day.toDateString() === today.toDateString();
              const isSelected = selectedDate && day.toDateString() === selectedDate.toDateString();
              const dayEvents = getEventsForDate(day);

              return (
                <div
                  key={index}
                  className={`h-24 border-r border-b border-gray-200 p-1 cursor-pointer hover:bg-gray-50 ${
                    isSelected ? 'bg-blue-50' : ''
                  }`}
                  onClick={() => setSelectedDate(day)}
                >
                  <div className={`text-sm font-medium ${
                    isToday ? 'text-[#a10101]' : 'text-gray-900'
                  }`}>
                    {day.getDate()}
                    {isToday && (
                      <div className="w-2 h-2 bg-[#a10101] rounded-full mx-auto mt-1"></div>
                    )}
                  </div>
                  <div className="mt-1 space-y-1">
                    {dayEvents.slice(0, 2).map(event => (
                      <div
                        key={event.id}
                        className={`text-xs p-1 rounded truncate ${getEventColor(event.type)}`}
                      >
                        {event.title}
                      </div>
                    ))}
                    {dayEvents.length > 2 && (
                      <div className="text-xs text-gray-500">
                        +{dayEvents.length - 2} más
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Events Sidebar */}
        <div className="space-y-6">
          {/* Selected Date Events */}
          {selectedDate && (
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
              <h4 className="font-semibold text-gray-900 mb-3">
                {selectedDate.toLocaleDateString('es-MX', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </h4>
              {selectedDateEvents.length > 0 ? (
                <div className="space-y-3">
                  {selectedDateEvents.map(event => (
                    <div key={event.id} className={`p-3 rounded-lg ${getEventColor(event.type)}`}>
                      <div className="flex items-center mb-1">
                        {getEventIcon(event.type)}
                        <span className="ml-2 font-medium text-sm">{event.title}</span>
                      </div>
                      <p className="text-xs opacity-80">{event.time}</p>
                      <p className="text-xs mt-1 opacity-90">{event.description}</p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-500 text-sm">No hay eventos programados</p>
              )}
            </div>
          )}

          {/* Upcoming Events */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h4 className="font-semibold text-gray-900 mb-3">Próximos Eventos</h4>
            <div className="space-y-3">
              {events
                .filter(event => new Date(event.date) >= today)
                .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                .slice(0, 5)
                .map(event => (
                  <div key={event.id} className="flex items-start space-x-3">
                    <div className={`p-1 rounded ${getEventColor(event.type)}`}>
                      {getEventIcon(event.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {event.title}
                      </p>
                      <p className="text-xs text-gray-600">
                        {new Date(event.date).toLocaleDateString('es-MX')} - {event.time}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Legend */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4">
            <h4 className="font-semibold text-gray-900 mb-3">Leyenda</h4>
            <div className="space-y-2">
              <div className="flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded mr-2"></div>
                <span className="text-sm text-gray-700">Exámenes</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-blue-500 rounded mr-2"></div>
                <span className="text-sm text-gray-700">Inscripciones</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded mr-2"></div>
                <span className="text-sm text-gray-700">Días festivos</span>
              </div>
              <div className="flex items-center">
                <div className="w-3 h-3 bg-purple-500 rounded mr-2"></div>
                <span className="text-sm text-gray-700">Eventos</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}