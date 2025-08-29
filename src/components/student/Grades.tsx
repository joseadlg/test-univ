import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

export default function Grades() {
  const [selectedSemester, setSelectedSemester] = useState('current');

  const currentGrades = [
    { subject: 'Matemáticas III', code: 'MAT301', credits: 8, grade: 9.2, trend: 'up' },
    { subject: 'Programación Web', code: 'PRO201', credits: 6, grade: 8.8, trend: 'up' },
    { subject: 'Base de Datos', code: 'BD301', credits: 8, grade: 9.0, trend: 'same' },
    { subject: 'Inglés IV', code: 'ING401', credits: 4, grade: 8.5, trend: 'down' },
    { subject: 'Estadística', code: 'EST201', credits: 6, grade: 8.9, trend: 'up' },
    { subject: 'Redes', code: 'RED301', credits: 8, grade: 8.7, trend: 'same' },
  ];

  const semesterAverage = 8.85;

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'down':
        return <TrendingDown className="w-4 h-4 text-red-500" />;
      default:
        return <Minus className="w-4 h-4 text-gray-500" />;
    }
  };

  const getGradeColor = (grade: number) => {
    if (grade >= 9) return 'text-green-600 bg-green-50';
    if (grade >= 8) return 'text-blue-600 bg-blue-50';
    if (grade >= 7) return 'text-orange-600 bg-orange-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Mis Calificaciones</h1>
        <p className="text-gray-600">Consulta tus calificaciones por semestre</p>
      </div>

      {/* Semester Selector */}
      <div className="mb-6">
        <select
          value={selectedSemester}
          onChange={(e) => setSelectedSemester(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
        >
          <option value="current">Semestre Actual (Otoño 2024)</option>
          <option value="previous1">Primavera 2024</option>
          <option value="previous2">Otoño 2023</option>
          <option value="previous3">Primavera 2023</option>
        </select>
      </div>

      {/* Average Card */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Promedio del Semestre</h3>
            <p className="text-3xl font-bold text-[#a10101]">{semesterAverage}</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-600">Créditos Totales</p>
            <p className="text-xl font-semibold text-gray-900">40</p>
          </div>
        </div>
      </div>

      {/* Grades Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Materia
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Código
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Créditos
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Calificación
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Tendencia
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentGrades.map((grade, index) => (
                <tr key={index} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{grade.subject}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{grade.code}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{grade.credits}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getGradeColor(grade.grade)}`}>
                      {grade.grade}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getTrendIcon(grade.trend)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Grade Scale */}
      <div className="mt-6 bg-gray-50 rounded-lg p-4">
        <h4 className="text-sm font-medium text-gray-900 mb-2">Escala de Calificaciones</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="flex items-center">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
            <span>9.0 - 10.0: Excelente</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-2"></div>
            <span>8.0 - 8.9: Muy Bien</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-orange-500 rounded-full mr-2"></div>
            <span>7.0 - 7.9: Bien</span>
          </div>
          <div className="flex items-center">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
            <span>6.0 - 6.9: Suficiente</span>
          </div>
        </div>
      </div>
    </div>
  );
}