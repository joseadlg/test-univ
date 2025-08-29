import React, { useState } from 'react';
import { Save, Upload, Download, Filter } from 'lucide-react';

export default function GradesManagement() {
  const [selectedPeriod, setSelectedPeriod] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('');
  const [students, setStudents] = useState([]);

  const periods = [
    { id: '2024-1', name: 'Enero - Junio 2024' },
    { id: '2023-2', name: 'Agosto - Diciembre 2023' },
    { id: '2023-1', name: 'Enero - Junio 2023' }
  ];

  const subjects = [
    { id: 'MAT301', name: 'Matemáticas III' },
    { id: 'PRO201', name: 'Programación Web' },
    { id: 'BD301', name: 'Base de Datos' },
    { id: 'ING401', name: 'Inglés IV' },
    { id: 'EST201', name: 'Estadística' }
  ];

  const groups = [
    { id: 'A', name: 'Grupo A' },
    { id: 'B', name: 'Grupo B' },
    { id: 'C', name: 'Grupo C' }
  ];

  const mockStudents = [
    {
      id: '1',
      studentId: '2021-001234',
      name: 'Juan Carlos Pérez',
      partial1: 8.5,
      partial2: 9.0,
      partial3: 8.8,
      final: 8.8
    },
    {
      id: '2',
      studentId: '2021-001235',
      name: 'María Elena González',
      partial1: 9.2,
      partial2: 8.7,
      partial3: 9.1,
      final: 9.0
    },
    {
      id: '3',
      studentId: '2021-001236',
      name: 'Carlos Alberto Ruiz',
      partial1: 7.8,
      partial2: 8.2,
      partial3: 8.0,
      final: 8.0
    },
    {
      id: '4',
      studentId: '2021-001237',
      name: 'Ana Sofía López',
      partial1: 9.5,
      partial2: 9.3,
      partial3: 9.4,
      final: 9.4
    },
    {
      id: '5',
      studentId: '2021-001238',
      name: 'Luis Fernando Martínez',
      partial1: 8.0,
      partial2: 7.5,
      partial3: 7.8,
      final: 7.8
    }
  ];

  const handleFilterChange = () => {
    if (selectedPeriod && selectedSubject && selectedGroup) {
      setStudents(mockStudents);
    } else {
      setStudents([]);
    }
  };

  React.useEffect(() => {
    handleFilterChange();
  }, [selectedPeriod, selectedSubject, selectedGroup]);

  const handleGradeChange = (studentId, field, value) => {
    const numValue = parseFloat(value);
    if (isNaN(numValue) || numValue < 0 || numValue > 10) return;

    setStudents(students.map(student =>
      student.id === studentId
        ? { ...student, [field]: numValue }
        : student
    ));
  };

  const calculateFinalGrade = (student) => {
    const average = (student.partial1 + student.partial2 + student.partial3) / 3;
    return Math.round(average * 10) / 10;
  };

  const handleSaveGrades = () => {
    if (students.length === 0) {
      alert('No hay calificaciones para guardar');
      return;
    }
    alert('Calificaciones guardadas exitosamente');
  };

  const handleImportGrades = () => {
    alert('Función de importación de calificaciones en desarrollo');
  };

  const handleExportGrades = () => {
    alert('Exportando calificaciones...');
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Gestión de Calificaciones</h1>
        <p className="text-gray-600">Administra las calificaciones de los estudiantes</p>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center mb-4">
          <Filter className="w-5 h-5 text-gray-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">Filtros de Búsqueda</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Periodo Escolar
            </label>
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
            >
              <option value="">Seleccionar periodo</option>
              {periods.map(period => (
                <option key={period.id} value={period.id}>{period.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Materia
            </label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
            >
              <option value="">Seleccionar materia</option>
              {subjects.map(subject => (
                <option key={subject.id} value={subject.id}>{subject.name}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Grupo
            </label>
            <select
              value={selectedGroup}
              onChange={(e) => setSelectedGroup(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
            >
              <option value="">Seleccionar grupo</option>
              {groups.map(group => (
                <option key={group.id} value={group.id}>{group.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      {students.length > 0 && (
        <div className="flex flex-wrap gap-3 mb-6">
          <button
            onClick={handleSaveGrades}
            className="flex items-center px-4 py-2 bg-[#a10101] text-white rounded-lg hover:bg-[#8b0000] transition-colors"
          >
            <Save className="w-4 h-4 mr-2" />
            Guardar Cambios
          </button>
          <button
            onClick={handleImportGrades}
            className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Upload className="w-4 h-4 mr-2" />
            Importar Calificaciones
          </button>
          <button
            onClick={handleExportGrades}
            className="flex items-center px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Download className="w-4 h-4 mr-2" />
            Exportar a Excel
          </button>
        </div>
      )}

      {/* Grades Table */}
      {students.length > 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
            <h3 className="text-lg font-semibold text-gray-900">
              Calificaciones - {subjects.find(s => s.id === selectedSubject)?.name} - Grupo {selectedGroup}
            </h3>
            <p className="text-sm text-gray-600">
              Periodo: {periods.find(p => p.id === selectedPeriod)?.name}
            </p>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Matrícula
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Estudiante
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Parcial 1
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Parcial 2
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Parcial 3
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Promedio
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Calificación Final
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {students.map((student) => {
                  const average = calculateFinalGrade(student);
                  return (
                    <tr key={student.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{student.studentId}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{student.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <input
                          type="number"
                          min="0"
                          max="10"
                          step="0.1"
                          value={student.partial1}
                          onChange={(e) => handleGradeChange(student.id, 'partial1', e.target.value)}
                          className="w-16 px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <input
                          type="number"
                          min="0"
                          max="10"
                          step="0.1"
                          value={student.partial2}
                          onChange={(e) => handleGradeChange(student.id, 'partial2', e.target.value)}
                          className="w-16 px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <input
                          type="number"
                          min="0"
                          max="10"
                          step="0.1"
                          value={student.partial3}
                          onChange={(e) => handleGradeChange(student.id, 'partial3', e.target.value)}
                          className="w-16 px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                        />
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <span className={`inline-flex px-2 py-1 text-sm font-semibold rounded-full ${
                          average >= 8 ? 'bg-green-100 text-green-800' :
                          average >= 7 ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }`}>
                          {average}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center">
                        <input
                          type="number"
                          min="0"
                          max="10"
                          step="0.1"
                          value={student.final}
                          onChange={(e) => handleGradeChange(student.id, 'final', e.target.value)}
                          className="w-16 px-2 py-1 text-center border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101] font-semibold"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-12 text-center">
          <div className="text-gray-400 mb-4">
            <Filter className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Selecciona los filtros</h3>
          <p className="text-gray-600">
            Selecciona el periodo escolar, materia y grupo para ver las calificaciones de los estudiantes.
          </p>
        </div>
      )}

      {/* Instructions */}
      <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="text-sm font-medium text-blue-900 mb-2">Instrucciones:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Selecciona los filtros para cargar la lista de estudiantes</li>
          <li>• Las calificaciones deben estar entre 0 y 10</li>
          <li>• El promedio se calcula automáticamente con los parciales</li>
          <li>• La calificación final puede ser editada manualmente</li>
          <li>• No olvides guardar los cambios antes de salir</li>
        </ul>
      </div>
    </div>
  );
}