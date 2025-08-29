import React, { useState } from 'react';
import { Plus, Minus, Clock, Users, MapPin } from 'lucide-react';

export default function Enrollment() {
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([]);

  const availableSubjects = [
    {
      id: '1',
      name: 'Programación Avanzada',
      code: 'PRO401',
      credits: 8,
      professor: 'Dr. García López',
      schedule: 'Lun-Mie-Vie 10:00-12:00',
      classroom: 'Lab-A201',
      capacity: 25,
      enrolled: 18,
      prerequisite: 'Programación II',
      available: true
    },
    {
      id: '2',
      name: 'Inteligencia Artificial',
      code: 'IA401',
      credits: 8,
      professor: 'Dra. Martínez Silva',
      schedule: 'Mar-Jue 14:00-16:00',
      classroom: 'Aula-B301',
      capacity: 20,
      enrolled: 19,
      prerequisite: 'Algoritmos III',
      available: true
    },
    {
      id: '3',
      name: 'Desarrollo Web Avanzado',
      code: 'WEB401',
      credits: 6,
      professor: 'Ing. Rodríguez Torres',
      schedule: 'Lun-Mie 16:00-18:00',
      classroom: 'Lab-C102',
      capacity: 30,
      enrolled: 22,
      prerequisite: 'Programación Web',
      available: true
    },
    {
      id: '4',
      name: 'Seguridad Informática',
      code: 'SEG401',
      credits: 6,
      professor: 'Dr. Hernández Ruiz',
      schedule: 'Mar-Jue 10:00-12:00',
      classroom: 'Aula-A105',
      capacity: 25,
      enrolled: 25,
      prerequisite: 'Redes',
      available: false
    },
    {
      id: '5',
      name: 'Gestión de Proyectos',
      code: 'GP401',
      credits: 4,
      professor: 'Lic. Pérez Mendoza',
      schedule: 'Viernes 14:00-18:00',
      classroom: 'Aula-B201',
      capacity: 35,
      enrolled: 15,
      prerequisite: 'Ninguno',
      available: true
    },
    {
      id: '6',
      name: 'Inglés V',
      code: 'ING501',
      credits: 4,
      professor: 'Prof. Johnson Smith',
      schedule: 'Lun-Mie 8:00-10:00',
      classroom: 'Aula-C301',
      capacity: 20,
      enrolled: 12,
      prerequisite: 'Inglés IV',
      available: true
    }
  ];

  const toggleSubject = (subjectId: string) => {
    if (selectedSubjects.includes(subjectId)) {
      setSelectedSubjects(selectedSubjects.filter(id => id !== subjectId));
    } else {
      setSelectedSubjects([...selectedSubjects, subjectId]);
    }
  };

  const totalCredits = selectedSubjects.reduce((total, subjectId) => {
    const subject = availableSubjects.find(s => s.id === subjectId);
    return total + (subject ? subject.credits : 0);
  }, 0);

  const handleEnrollment = () => {
    if (selectedSubjects.length === 0) {
      alert('Selecciona al menos una materia para inscribirte.');
      return;
    }
    alert(`Inscripción exitosa para ${selectedSubjects.length} materia(s) - ${totalCredits} créditos totales`);
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Inscripción de Materias</h1>
        <p className="text-gray-600">Selecciona las materias para el próximo semestre</p>
      </div>

      {/* Enrollment Summary */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Resumen de Inscripción</h3>
            <p className="text-gray-600">Semestre Primavera 2024</p>
          </div>
          <div className="text-right mt-4 md:mt-0">
            <p className="text-sm text-gray-600">Materias seleccionadas: <span className="font-semibold">{selectedSubjects.length}</span></p>
            <p className="text-sm text-gray-600">Créditos totales: <span className="font-semibold text-[#a10101]">{totalCredits}</span></p>
            <p className="text-xs text-gray-500 mt-1">Máximo: 40 créditos</p>
          </div>
        </div>
        
        {selectedSubjects.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <button
              onClick={handleEnrollment}
              className="bg-[#a10101] text-white px-6 py-2 rounded-lg hover:bg-[#8b0000] transition-colors"
            >
              Confirmar Inscripción
            </button>
          </div>
        )}
      </div>

      {/* Available Subjects */}
      <div className="space-y-4">
        {availableSubjects.map((subject) => (
          <div
            key={subject.id}
            className={`bg-white rounded-lg shadow-sm border transition-all ${
              selectedSubjects.includes(subject.id)
                ? 'border-[#a10101] ring-2 ring-[#a10101] ring-opacity-20'
                : 'border-gray-200 hover:border-gray-300'
            } ${!subject.available ? 'opacity-60' : ''}`}
          >
            <div className="p-6">
              <div className="flex justify-between items-start">
                <div className="flex-1">
                  <div className="flex items-center mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{subject.name}</h3>
                    <span className="ml-3 text-sm text-gray-500">({subject.code})</span>
                    <span className="ml-3 bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">
                      {subject.credits} créditos
                    </span>
                    {!subject.available && (
                      <span className="ml-3 bg-red-100 text-red-800 text-xs px-2 py-1 rounded-full">
                        Cupo lleno
                      </span>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                    <div className="flex items-center">
                      <Users className="w-4 h-4 mr-2" />
                      Prof. {subject.professor}
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-2" />
                      {subject.schedule}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="w-4 h-4 mr-2" />
                      {subject.classroom}
                    </div>
                  </div>
                  
                  <div className="mt-3 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-600">
                        Prerequisito: <span className="font-medium">{subject.prerequisite}</span>
                      </p>
                    </div>
                    <div className="text-sm text-gray-600">
                      Cupo: {subject.enrolled}/{subject.capacity}
                      <div className="w-24 bg-gray-200 rounded-full h-2 ml-2 inline-block">
                        <div
                          className="bg-[#a10101] h-2 rounded-full"
                          style={{ width: `${(subject.enrolled / subject.capacity) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="ml-6">
                  {subject.available ? (
                    <button
                      onClick={() => toggleSubject(subject.id)}
                      className={`p-3 rounded-lg transition-colors ${
                        selectedSubjects.includes(subject.id)
                          ? 'bg-[#a10101] text-white hover:bg-[#8b0000]'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {selectedSubjects.includes(subject.id) ? (
                        <Minus className="w-5 h-5" />
                      ) : (
                        <Plus className="w-5 h-5" />
                      )}
                    </button>
                  ) : (
                    <div className="p-3 bg-gray-100 rounded-lg">
                      <span className="text-sm text-gray-500">No disponible</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Important Notes */}
      <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-yellow-800 mb-2">Información Importante:</h4>
        <ul className="text-sm text-yellow-700 space-y-1">
          <li>• Las inscripciones estarán abiertas hasta el 25 de enero de 2024</li>
          <li>• El máximo de créditos permitidos por semestre es de 40</li>
          <li>• Verifica que cumples con los prerequisitos antes de inscribirte</li>
          <li>• Los pagos deben estar al corriente para confirmar la inscripción</li>
        </ul>
      </div>
    </div>
  );
}