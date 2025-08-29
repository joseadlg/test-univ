import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus, Edit, Trash2, Calendar as CalendarIcon } from 'lucide-react';

export default function CalendarManagement() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [events, setEvents] = useState([
    {
      id: '1',
      title: 'Inicio de Semestre',
      date: '2024-01-15',
      type: 'academic',
      description: 'Inicio oficial del semestre primavera 2024'
    },
    {
      id: '2',
      title: 'Inscripciones Abiertas',
      date: '2024-01-20',
      type: 'enrollment',
      description: 'Período de inscripciones para materias'
    },
    {
      id: '3',
      title: 'Día Festivo - Año Nuevo',
      date: '2024-01-01',
      type: 'holiday',
      description: 'No hay clases por celebración de Año Nuevo'
    },
    {
      id: '4',
      title: 'Exámenes Finales',
      date: '2024-01-25',
      type: 'exam',
      description: 'Inicio del período de exámenes finales'
    }
  ]);

  const [formData, setFormData] = useState({
    title: '',
    date: '',
    type: 'academic',
    description: ''
  });

  const eventTypes = [
    { value: 'academic', label: 'Académico', color: 'bg-blue-100 text-blue-800' },
    { value: 'enrollment', label: 'Inscripciones', color: 'bg-green-100 text-green-800' },
    { value: 'exam', label: 'Exámenes', color: 'bg-red-100 text-red-800' },
    { value: 'holiday', label: 'Día Festivo', color: 'bg-purple-100 text-purple-800' },
    { value: 'event', label: 'Evento', color: 'bg-yellow-100 text-yellow-800' }
  ];

  const getMonthName = (date) => {
    return date.toLocaleDateString('es-MX', { month: 'long', year: 'numeric' });
  };

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const days = [];
    
    for (let i = 0; i < startingDayOfWeek; i++) {
      days.push(null);
    }
    
    for (let day = 1; day <= daysInMonth; day++) {
      days.push(new Date(year, month, day));
    }
    
    return days;
  };

  const getEventsForDate = (date) => {
    const dateString = date.toISOString().split('T')[0];
    return events.filter(event => event.date === dateString);
  };

  const navigateMonth = (direction) => {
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

  const handleOpenModal = (event = null, date = null) => {
    if (event) {
      setEditingEvent(event);
      setFormData({
        title: event.title,
        date: event.date,
        type: event.type,
        description: event.description
      });
    } else {
      setEditingEvent(null);
      setFormData({
        title: '',
        date: date ? date.toISOString().split('T')[0] : '',
        type: 'academic',
        description: ''
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingEvent(null);
    setFormData({
      title: '',
      date: '',
      type: 'academic',
      description: ''
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingEvent) {
      setEvents(events.map(event =>
        event.id === editingEvent.id
          ? { ...event, ...formData }
          : event
      ));
    } else {
      const newEvent = {
        id: Date.now().toString(),
        ...formData
      };
      setEvents([...events, newEvent]);
    }

    handleCloseModal();
  };

  const handleDeleteEvent = (eventId) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este evento?')) {
      setEvents(events.filter(event => event.id !== eventId));
    }
  };

  const getEventTypeColor = (type) => {
    const eventType = eventTypes.find(t => t.value === type);
    return eventType ? eventType.color : 'bg-gray-100 text-gray-800';
  };

  const days = getDaysInMonth(currentDate);
  const today = new Date();

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Gestión del Calendario</h1>
        <p className="text-gray-600">Administra el calendario académico oficial</p>
      </div>

      {/* Calendar Header */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 capitalize">
            {getMonthName(currentDate)}
          </h3>
          <div className="flex items-center space-x-4">
            <button
              onClick={() => handleOpenModal()}
              className="flex items-center px-4 py-2 bg-[#a10101] text-white rounded-lg hover:bg-[#8b0000] transition-colors"
            >
              <Plus className="w-4 h-4 mr-2" />
              Agregar Evento
            </button>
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
              return <div key={index} className="h-32 border-r border-b border-gray-200"></div>;
            }

            const isToday = day.toDateString() === today.toDateString();
            const dayEvents = getEventsForDate(day);

            return (
              <div
                key={index}
                className="h-32 border-r border-b border-gray-200 p-1 relative group hover:bg-gray-50"
              >
                <div className={`text-sm font-medium mb-1 ${
                  isToday ? 'text-[#a10101]' : 'text-gray-900'
                }`}>
                  {day.getDate()}
                  {isToday && (
                    <div className="w-2 h-2 bg-[#a10101] rounded-full mx-auto mt-1"></div>
                  )}
                </div>
                
                <div className="space-y-1">
                  {dayEvents.slice(0, 2).map(event => (
                    <div
                      key={event.id}
                      onClick={() => handleOpenModal(event)}
                      className={`text-xs p-1 rounded truncate cursor-pointer hover:opacity-80 ${getEventTypeColor(event.type)}`}
                      title={event.title}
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

                {/* Add event button on hover */}
                <button
                  onClick={() => handleOpenModal(null, day)}
                  className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 p-1 bg-[#a10101] text-white rounded hover:bg-[#8b0000] transition-all"
                  title="Agregar evento"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Events List */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Eventos del Mes</h3>
        </div>
        
        <div className="divide-y divide-gray-200">
          {events
            .filter(event => {
              const eventDate = new Date(event.date);
              return eventDate.getMonth() === currentDate.getMonth() && 
                     eventDate.getFullYear() === currentDate.getFullYear();
            })
            .sort((a, b) => new Date(a.date) - new Date(b.date))
            .map(event => (
              <div key={event.id} className="p-6 hover:bg-gray-50">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center mb-2">
                      <h4 className="text-lg font-medium text-gray-900 mr-3">{event.title}</h4>
                      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getEventTypeColor(event.type)}`}>
                        {eventTypes.find(t => t.value === event.type)?.label}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(event.date).toLocaleDateString('es-MX', {
                        weekday: 'long',
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleOpenModal(event)}
                      className="p-2 text-[#a10101] hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Edit className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleDeleteEvent(event.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {editingEvent ? 'Editar Evento' : 'Agregar Nuevo Evento'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Título del Evento
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                  placeholder="ej. Inicio de Semestre"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fecha
                </label>
                <input
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tipo de Evento
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                >
                  {eventTypes.map(type => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Descripción
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                  placeholder="Descripción del evento..."
                />
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-[#a10101] text-white rounded-lg hover:bg-[#8b0000] transition-colors"
                >
                  {editingEvent ? 'Actualizar' : 'Crear'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}