import React, { useState } from 'react';
import { BarChart3, Download, FileText, Users, GraduationCap, CreditCard, Calendar, TrendingUp } from 'lucide-react';

export default function ReportsManagement() {
  const [selectedReport, setSelectedReport] = useState(null);
  const [reportData, setReportData] = useState(null);

  const reportTypes = [
    {
      id: 'enrollments',
      title: 'Reporte de Inscripciones por Materia',
      description: 'Estadísticas de inscripciones por materia y semestre',
      icon: Users,
      color: 'bg-blue-500'
    },
    {
      id: 'grades',
      title: 'Reporte de Calificaciones por Grupo',
      description: 'Análisis de rendimiento académico por grupo',
      icon: GraduationCap,
      color: 'bg-green-500'
    },
    {
      id: 'payments',
      title: 'Reporte de Alumnos con Adeudos',
      description: 'Estado financiero de estudiantes con pagos pendientes',
      icon: CreditCard,
      color: 'bg-red-500'
    },
    {
      id: 'academic-performance',
      title: 'Rendimiento Académico General',
      description: 'Estadísticas generales de aprovechamiento escolar',
      icon: TrendingUp,
      color: 'bg-purple-500'
    },
    {
      id: 'attendance',
      title: 'Reporte de Asistencias',
      description: 'Control de asistencias por materia y estudiante',
      icon: Calendar,
      color: 'bg-orange-500'
    },
    {
      id: 'financial',
      title: 'Reporte Financiero Institucional',
      description: 'Ingresos y estado financiero de la institución',
      icon: BarChart3,
      color: 'bg-indigo-500'
    }
  ];

  const mockReportData = {
    enrollments: {
      title: 'Inscripciones por Materia - Semestre Actual',
      data: [
        { subject: 'Matemáticas III', enrolled: 25, capacity: 30, percentage: 83.3 },
        { subject: 'Programación Web', enrolled: 22, capacity: 25, percentage: 88.0 },
        { subject: 'Base de Datos', enrolled: 18, capacity: 20, percentage: 90.0 },
        { subject: 'Inglés IV', enrolled: 20, capacity: 25, percentage: 80.0 },
        { subject: 'Estadística', enrolled: 28, capacity: 30, percentage: 93.3 }
      ],
      summary: {
        totalStudents: 113,
        totalCapacity: 130,
        averageOccupancy: 86.9
      }
    },
    grades: {
      title: 'Calificaciones por Grupo - Último Período',
      data: [
        { group: 'Grupo A - Matemáticas III', students: 25, average: 8.7, passed: 23, failed: 2 },
        { group: 'Grupo B - Programación Web', students: 22, average: 9.1, passed: 22, failed: 0 },
        { group: 'Grupo A - Base de Datos', students: 18, average: 8.4, passed: 16, failed: 2 },
        { group: 'Grupo C - Inglés IV', students: 20, average: 8.9, passed: 19, failed: 1 },
        { group: 'Grupo A - Estadística', students: 28, average: 8.2, passed: 25, failed: 3 }
      ],
      summary: {
        totalStudents: 113,
        overallAverage: 8.66,
        totalPassed: 105,
        totalFailed: 8,
        passRate: 92.9
      }
    },
    payments: {
      title: 'Estudiantes con Adeudos Pendientes',
      data: [
        { student: 'Juan Carlos Pérez', studentId: '2021-001234', amount: 2950, concepts: 2, lastPayment: '2023-12-28' },
        { student: 'Carlos Alberto Ruiz', studentId: '2021-001236', amount: 2500, concepts: 1, lastPayment: '2023-11-25' },
        { student: 'Luis Fernando Martínez', studentId: '2021-001238', amount: 1200, concepts: 1, lastPayment: '2024-01-15' },
        { student: 'Ana Patricia Hernández', studentId: '2021-001240', amount: 3750, concepts: 3, lastPayment: '2023-10-30' }
      ],
      summary: {
        totalDebtors: 4,
        totalDebt: 10400,
        averageDebt: 2600,
        oldestDebt: '2023-10-30'
      }
    }
  };

  const generateReport = (reportId) => {
    setSelectedReport(reportId);
    setReportData(mockReportData[reportId] || null);
  };

  const downloadReport = (format) => {
    alert(`Descargando reporte en formato ${format.toUpperCase()}...`);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-MX');
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Reportes y Estadísticas</h1>
        <p className="text-gray-600">Genera informes detallados para la toma de decisiones</p>
      </div>

      {/* Report Types Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {reportTypes.map((report) => {
          const Icon = report.icon;
          return (
            <div
              key={report.id}
              className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => generateReport(report.id)}
            >
              <div className="flex items-center mb-4">
                <div className={`${report.color} rounded-lg p-3 mr-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{report.title}</h3>
                </div>
              </div>
              <p className="text-gray-600 text-sm mb-4">{report.description}</p>
              <button className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 px-4 rounded-lg transition-colors">
                Generar Reporte
              </button>
            </div>
          );
        })}
      </div>

      {/* Report Results */}
      {reportData && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">{reportData.title}</h3>
            <div className="flex space-x-2">
              <button
                onClick={() => downloadReport('pdf')}
                className="flex items-center px-3 py-2 bg-[#a10101] text-white rounded-lg hover:bg-[#8b0000] transition-colors"
              >
                <Download className="w-4 h-4 mr-2" />
                PDF
              </button>
              <button
                onClick={() => downloadReport('excel')}
                className="flex items-center px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              >
                <FileText className="w-4 h-4 mr-2" />
                Excel
              </button>
            </div>
          </div>

          {/* Enrollments Report */}
          {selectedReport === 'enrollments' && (
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-blue-600">Total Estudiantes</p>
                  <p className="text-2xl font-bold text-blue-900">{reportData.summary.totalStudents}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-green-600">Capacidad Total</p>
                  <p className="text-2xl font-bold text-green-900">{reportData.summary.totalCapacity}</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-purple-600">Ocupación Promedio</p>
                  <p className="text-2xl font-bold text-purple-900">{reportData.summary.averageOccupancy}%</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Materia</th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Inscritos</th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Capacidad</th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Ocupación</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {reportData.data.map((item, index) => (
                      <tr key={index}>
                        <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{item.subject}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-center">{item.enrolled}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-center">{item.capacity}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-center">
                          <div className="flex items-center justify-center">
                            <span className="mr-2">{item.percentage}%</span>
                            <div className="w-16 bg-gray-200 rounded-full h-2">
                              <div
                                className="bg-[#a10101] h-2 rounded-full"
                                style={{ width: `${item.percentage}%` }}
                              ></div>
                            </div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Grades Report */}
          {selectedReport === 'grades' && (
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="bg-blue-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-blue-600">Total Estudiantes</p>
                  <p className="text-2xl font-bold text-blue-900">{reportData.summary.totalStudents}</p>
                </div>
                <div className="bg-green-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-green-600">Promedio General</p>
                  <p className="text-2xl font-bold text-green-900">{reportData.summary.overallAverage}</p>
                </div>
                <div className="bg-purple-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-purple-600">Aprobados</p>
                  <p className="text-2xl font-bold text-purple-900">{reportData.summary.totalPassed}</p>
                </div>
                <div className="bg-red-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-red-600">Tasa de Aprobación</p>
                  <p className="text-2xl font-bold text-red-900">{reportData.summary.passRate}%</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grupo</th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Estudiantes</th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Promedio</th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Aprobados</th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Reprobados</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {reportData.data.map((item, index) => (
                      <tr key={index}>
                        <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{item.group}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-center">{item.students}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-center">
                          <span className={`px-2 py-1 rounded-full text-sm font-semibold ${
                            item.average >= 9 ? 'bg-green-100 text-green-800' :
                            item.average >= 8 ? 'bg-blue-100 text-blue-800' :
                            'bg-yellow-100 text-yellow-800'
                          }`}>
                            {item.average}
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center text-green-600 font-semibold">{item.passed}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-center text-red-600 font-semibold">{item.failed}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Payments Report */}
          {selectedReport === 'payments' && (
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                <div className="bg-red-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-red-600">Total Deudores</p>
                  <p className="text-2xl font-bold text-red-900">{reportData.summary.totalDebtors}</p>
                </div>
                <div className="bg-orange-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-orange-600">Adeudo Total</p>
                  <p className="text-2xl font-bold text-orange-900">{formatCurrency(reportData.summary.totalDebt)}</p>
                </div>
                <div className="bg-yellow-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-yellow-600">Adeudo Promedio</p>
                  <p className="text-2xl font-bold text-yellow-900">{formatCurrency(reportData.summary.averageDebt)}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-sm font-medium text-gray-600">Adeudo Más Antiguo</p>
                  <p className="text-2xl font-bold text-gray-900">{formatDate(reportData.summary.oldestDebt)}</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estudiante</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Matrícula</th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Adeudo</th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Conceptos</th>
                      <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Último Pago</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {reportData.data.map((item, index) => (
                      <tr key={index}>
                        <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{item.student}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-gray-600">{item.studentId}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-center">
                          <span className="text-red-600 font-semibold">{formatCurrency(item.amount)}</span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-center">{item.concepts}</td>
                        <td className="px-6 py-4 whitespace-nowrap text-center text-gray-600">{formatDate(item.lastPayment)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Instructions */}
      {!reportData && (
        <div className="bg-gray-50 rounded-lg p-12 text-center">
          <div className="text-gray-400 mb-4">
            <BarChart3 className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Selecciona un tipo de reporte</h3>
          <p className="text-gray-600">
            Haz clic en cualquiera de las opciones anteriores para generar un reporte detallado.
          </p>
        </div>
      )}
    </div>
  );
}