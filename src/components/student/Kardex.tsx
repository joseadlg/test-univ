import React, { useState } from 'react';
import { Download, Filter } from 'lucide-react';

export default function Kardex() {
  const [filterYear, setFilterYear] = useState('all');

  const academicHistory = [
    {
      semester: 'Primavera 2024',
      subjects: [
        { name: 'Algoritmos II', code: 'ALG201', credits: 8, grade: 9.1, status: 'Aprobada' },
        { name: 'Inglés III', code: 'ING301', credits: 4, grade: 8.7, status: 'Aprobada' },
        { name: 'Química General', code: 'QUI101', credits: 6, grade: 8.9, status: 'Aprobada' },
        { name: 'Matemáticas II', code: 'MAT201', credits: 8, grade: 9.3, status: 'Aprobada' },
        { name: 'Física II', code: 'FIS201', credits: 8, grade: 8.5, status: 'Aprobada' },
      ],
      average: 8.9,
      totalCredits: 34
    },
    {
      semester: 'Otoño 2023',
      subjects: [
        { name: 'Programación I', code: 'PRO101', credits: 8, grade: 9.0, status: 'Aprobada' },
        { name: 'Matemáticas I', code: 'MAT101', credits: 8, grade: 8.8, status: 'Aprobada' },
        { name: 'Inglés II', code: 'ING201', credits: 4, grade: 8.6, status: 'Aprobada' },
        { name: 'Física I', code: 'FIS101', credits: 8, grade: 8.4, status: 'Aprobada' },
        { name: 'Comunicación', code: 'COM101', credits: 4, grade: 9.2, status: 'Aprobada' },
      ],
      average: 8.8,
      totalCredits: 32
    },
    {
      semester: 'Primavera 2023',
      subjects: [
        { name: 'Introducción a la Computación', code: 'ICO101', credits: 6, grade: 9.5, status: 'Aprobada' },
        { name: 'Álgebra', code: 'ALG101', credits: 8, grade: 8.9, status: 'Aprobada' },
        { name: 'Inglés I', code: 'ING101', credits: 4, grade: 8.7, status: 'Aprobada' },
        { name: 'Metodología de la Investigación', code: 'MET101', credits: 4, grade: 9.1, status: 'Aprobada' },
        { name: 'Ética Profesional', code: 'ETI101', credits: 4, grade: 9.3, status: 'Aprobada' },
      ],
      average: 9.1,
      totalCredits: 26
    }
  ];

  const overallStats = {
    totalCredits: academicHistory.reduce((sum, semester) => sum + semester.totalCredits, 0),
    overallAverage: 8.9,
    completedSemesters: academicHistory.length,
    approvedSubjects: academicHistory.reduce((sum, semester) => sum + semester.subjects.length, 0)
  };

  const getGradeColor = (grade: number) => {
    if (grade >= 9) return 'text-green-600 bg-green-50';
    if (grade >= 8) return 'text-blue-600 bg-blue-50';
    if (grade >= 7) return 'text-orange-600 bg-orange-50';
    return 'text-red-600 bg-red-50';
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Kardex Académico</h1>
          <p className="text-gray-600">Historial completo de materias cursadas</p>
        </div>
        <div className="flex space-x-3 mt-4 sm:mt-0">
          <button className="flex items-center px-4 py-2 bg-[#a10101] text-white rounded-lg hover:bg-[#8b0000] transition-colors">
            <Download className="w-4 h-4 mr-2" />
            Descargar PDF
          </button>
        </div>
      </div>

      {/* Overall Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">Promedio General</p>
            <p className="text-3xl font-bold text-[#a10101]">{overallStats.overallAverage}</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">Créditos Totales</p>
            <p className="text-3xl font-bold text-gray-900">{overallStats.totalCredits}</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">Semestres</p>
            <p className="text-3xl font-bold text-gray-900">{overallStats.completedSemesters}</p>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="text-center">
            <p className="text-sm font-medium text-gray-600">Materias Aprobadas</p>
            <p className="text-3xl font-bold text-gray-900">{overallStats.approvedSubjects}</p>
          </div>
        </div>
      </div>

      {/* Academic History */}
      <div className="space-y-6">
        {academicHistory.map((semester, semesterIndex) => (
          <div key={semesterIndex} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <div className="flex justify-between items-center">
                <h3 className="text-lg font-semibold text-gray-900">{semester.semester}</h3>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Promedio: <span className="font-semibold text-[#a10101]">{semester.average}</span></p>
                  <p className="text-sm text-gray-600">Créditos: <span className="font-semibold">{semester.totalCredits}</span></p>
                </div>
              </div>
            </div>
            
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
                      Estado
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {semester.subjects.map((subject, subjectIndex) => (
                    <tr key={subjectIndex} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{subject.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">{subject.code}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{subject.credits}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`inline-flex px-3 py-1 text-sm font-semibold rounded-full ${getGradeColor(subject.grade)}`}>
                          {subject.grade}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">
                          {subject.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}