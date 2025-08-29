import React from 'react';
import { Clock, MapPin, User } from 'lucide-react';

export default function Schedule() {
  const schedule = {
    'Lunes': [
      { time: '08:00-10:00', subject: 'Inglés V', professor: 'Prof. Johnson Smith', classroom: 'Aula-C301', color: 'bg-blue-100 border-blue-300' },
      { time: '10:00-12:00', subject: 'Matemáticas III', professor: 'Dr. López García', classroom: 'Aula-A201', color: 'bg-green-100 border-green-300' },
      { time: '14:00-16:00', subject: 'Programación Web', professor: 'Ing. Martínez Silva', classroom: 'Lab-B102', color: 'bg-purple-100 border-purple-300' },
    ],
    'Martes': [
      { time: '09:00-11:00', subject: 'Base de Datos', professor: 'Dr. Rodríguez Torres', classroom: 'Lab-A301', color: 'bg-red-100 border-red-300' },
      { time: '12:00-14:00', subject: 'Estadística', professor: 'Dra. Hernández Ruiz', classroom: 'Aula-B205', color: 'bg-yellow-100 border-yellow-300' },
      { time: '16:00-18:00', subject: 'Redes', professor: 'Ing. Pérez Mendoza', classroom: 'Lab-C201', color: 'bg-indigo-100 border-indigo-300' },
    ],
    'Miércoles': [
      { time: '08:00-10:00', subject: 'Inglés V', professor: 'Prof. Johnson Smith', classroom: 'Aula-C301', color: 'bg-blue-100 border-blue-300' },
      { time: '10:00-12:00', subject: 'Matemáticas III', professor: 'Dr. López García', classroom: 'Aula-A201', color: 'bg-green-100 border-green-300' },
      { time: '14:00-16:00', subject: 'Programación Web', professor: 'Ing. Martínez Silva', classroom: 'Lab-B102', color: 'bg-purple-100 border-purple-300' },
    ],
    'Jueves': [
      { time: '09:00-11:00', subject: 'Base de Datos', professor: 'Dr. Rodríguez Torres', classroom: 'Lab-A301', color: 'bg-red-100 border-red-300' },
      { time: '12:00-14:00', subject: 'Estadística', professor: 'Dra. Hernández Ruiz', classroom: 'Aula-B205', color: 'bg-yellow-100 border-yellow-300' },
      { time: '16:00-18:00', subject: 'Redes', professor: 'Ing. Pérez Mendoza', classroom: 'Lab-C201', color: 'bg-indigo-100 border-indigo-300' },
    ],
    'Viernes': [
      { time: '10:00-12:00', subject: 'Matemáticas III', professor: 'Dr. López García', classroom: 'Aula-A201', color: 'bg-green-100 border-green-300' },
    ],
  };

  const timeSlots = [
    '08:00', '09:00', '10:00', '11:00', '12:00', '13:00', 
    '14:00', '15:00', '16:00', '17:00', '18:00'
  ];

  const days = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes'];

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Horario de Clases</h1>
        <p className="text-gray-600">Semestre Otoño 2024</p>
      </div>

      {/* Mobile View - List Format */}
      <div className="lg:hidden space-y-6">
        {days.map((day) => (
          <div key={day} className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="bg-[#a10101] text-white px-4 py-3 rounded-t-lg">
              <h3 className="font-semibold">{day}</h3>
            </div>
            <div className="p-4 space-y-3">
              {schedule[day as keyof typeof schedule]?.length > 0 ? (
                schedule[day as keyof typeof schedule].map((class_, index) => (
                  <div key={index} className={`p-3 rounded-lg border-2 ${class_.color}`}>
                    <div className="flex items-center mb-2">
                      <Clock className="w-4 h-4 mr-2" />
                      <span className="font-semibold">{class_.time}</span>
                    </div>
                    <h4 className="font-medium text-gray-900 mb-1">{class_.subject}</h4>
                    <div className="text-sm text-gray-600 space-y-1">
                      <div className="flex items-center">
                        <User className="w-3 h-3 mr-1" />
                        {class_.professor}
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-3 h-3 mr-1" />
                        {class_.classroom}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-gray-500 text-center py-4">Sin clases programadas</p>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Desktop View - Calendar Grid */}
      <div className="hidden lg:block bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="grid grid-cols-6 bg-gray-50">
          <div className="p-4 border-r border-gray-200">
            <span className="font-semibold text-gray-900">Hora</span>
          </div>
          {days.map((day) => (
            <div key={day} className="p-4 border-r border-gray-200 last:border-r-0">
              <span className="font-semibold text-gray-900">{day}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-6 divide-x divide-gray-200">
          <div className="divide-y divide-gray-200">
            {timeSlots.map((time) => (
              <div key={time} className="h-20 p-2 bg-gray-50 flex items-center justify-center">
                <span className="text-sm font-medium text-gray-600">{time}</span>
              </div>
            ))}
          </div>
          
          {days.map((day) => (
            <div key={day} className="divide-y divide-gray-200">
              {timeSlots.map((time) => {
                const daySchedule = schedule[day as keyof typeof schedule] || [];
                const classInSlot = daySchedule.find(class_ => 
                  class_.time.includes(time)
                );
                
                return (
                  <div key={`${day}-${time}`} className="h-20 p-1">
                    {classInSlot && (
                      <div className={`h-full p-2 rounded border-2 ${classInSlot.color} text-xs`}>
                        <div className="font-medium text-gray-900 truncate">
                          {classInSlot.subject}
                        </div>
                        <div className="text-gray-600 truncate">
                          {classInSlot.classroom}
                        </div>
                        <div className="text-gray-600 truncate">
                          {classInSlot.professor.split(' ').slice(-2).join(' ')}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Schedule Summary */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Resumen Semanal</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Total de horas:</span>
              <span className="font-medium">32 hrs/semana</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Materias:</span>
              <span className="font-medium">6 materias</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Días con clases:</span>
              <span className="font-medium">Lun - Vie</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Próxima Clase</h3>
          <div className="text-sm">
            <p className="font-medium text-[#a10101]">Matemáticas III</p>
            <p className="text-gray-600">Mañana - 10:00 AM</p>
            <p className="text-gray-600">Aula A-201</p>
            <p className="text-gray-600">Dr. López García</p>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Recordatorio</h3>
          <div className="text-sm text-gray-600">
            <p>Revisa los horarios regularmente por cambios. Las notificaciones de cambios se envían por correo.</p>
          </div>
        </div>
      </div>
    </div>
  );
}