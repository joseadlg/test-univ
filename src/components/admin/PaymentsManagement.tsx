import React, { useState } from 'react';
import { Search, CreditCard, CheckCircle, AlertCircle, Clock, User, DollarSign } from 'lucide-react';

export default function PaymentsManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStudent, setSelectedStudent] = useState(null);

  const students = [
    {
      id: '1',
      studentId: '2021-001234',
      name: 'Juan Carlos Pérez',
      email: 'juan.perez@kirei.edu',
      career: 'Ingeniería en Sistemas',
      semester: 5
    },
    {
      id: '2',
      studentId: '2021-001235',
      name: 'María Elena González',
      email: 'maria.gonzalez@kirei.edu',
      career: 'Ingeniería en Sistemas',
      semester: 5
    },
    {
      id: '3',
      studentId: '2021-001236',
      name: 'Carlos Alberto Ruiz',
      email: 'carlos.ruiz@kirei.edu',
      career: 'Ingeniería Industrial',
      semester: 4
    }
  ];

  const paymentsData = {
    '1': [
      {
        id: 'p1',
        concept: 'Colegiatura Enero 2024',
        amount: 2500,
        dueDate: '2024-01-30',
        status: 'pending',
        description: 'Pago de colegiatura correspondiente al mes de enero 2024'
      },
      {
        id: 'p2',
        concept: 'Seguro Escolar 2024',
        amount: 450,
        dueDate: '2024-02-15',
        status: 'pending',
        description: 'Seguro médico escolar para el año 2024'
      },
      {
        id: 'p3',
        concept: 'Colegiatura Diciembre 2023',
        amount: 2500,
        dueDate: '2023-12-30',
        status: 'paid',
        paymentDate: '2023-12-28',
        description: 'Pago de colegiatura correspondiente al mes de diciembre 2023'
      },
      {
        id: 'p4',
        concept: 'Laboratorio de Computación',
        amount: 300,
        dueDate: '2024-01-15',
        status: 'overdue',
        description: 'Cuota de laboratorio de computación semestre otoño 2024'
      }
    ],
    '2': [
      {
        id: 'p5',
        concept: 'Colegiatura Enero 2024',
        amount: 2500,
        dueDate: '2024-01-30',
        status: 'paid',
        paymentDate: '2024-01-25',
        description: 'Pago de colegiatura correspondiente al mes de enero 2024'
      },
      {
        id: 'p6',
        concept: 'Seguro Escolar 2024',
        amount: 450,
        dueDate: '2024-02-15',
        status: 'paid',
        paymentDate: '2024-01-20',
        description: 'Seguro médico escolar para el año 2024'
      }
    ],
    '3': [
      {
        id: 'p7',
        concept: 'Colegiatura Enero 2024',
        amount: 2500,
        dueDate: '2024-01-30',
        status: 'overdue',
        description: 'Pago de colegiatura correspondiente al mes de enero 2024'
      },
      {
        id: 'p8',
        concept: 'Cuota de Titulación',
        amount: 1200,
        dueDate: '2024-03-01',
        status: 'pending',
        description: 'Cuota para proceso de titulación'
      }
    ]
  };

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.studentId.includes(searchTerm) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleStudentSelect = (student) => {
    setSelectedStudent(student);
  };

  const handlePaymentStatusChange = (paymentId, newStatus) => {
    if (window.confirm(`¿Confirmar cambio de estado del pago a "${newStatus === 'paid' ? 'Pagado' : 'Pendiente'}"?`)) {
      // Here you would update the payment status in your state management
      alert(`Estado del pago actualizado a: ${newStatus === 'paid' ? 'Pagado' : 'Pendiente'}`);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'paid':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
            <CheckCircle className="w-3 h-3 mr-1" />
            Pagado
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
            <Clock className="w-3 h-3 mr-1" />
            Pendiente
          </span>
        );
      case 'overdue':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            <AlertCircle className="w-3 h-3 mr-1" />
            Vencido
          </span>
        );
      default:
        return null;
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-MX', {
      style: 'currency',
      currency: 'MXN'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-MX', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const studentPayments = selectedStudent ? paymentsData[selectedStudent.id] || [] : [];
  const pendingAmount = studentPayments
    .filter(p => p.status === 'pending' || p.status === 'overdue')
    .reduce((sum, p) => sum + p.amount, 0);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Gestión de Pagos</h1>
        <p className="text-gray-600">Administra el estado financiero de los estudiantes</p>
      </div>

      {/* Search Section */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-6">
        <div className="flex items-center mb-4">
          <Search className="w-5 h-5 text-gray-600 mr-2" />
          <h3 className="text-lg font-semibold text-gray-900">Buscar Estudiante</h3>
        </div>
        
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Buscar por nombre, matrícula o email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
          />
        </div>

        {/* Search Results */}
        {searchTerm && (
          <div className="mt-4 space-y-2">
            {filteredStudents.map((student) => (
              <div
                key={student.id}
                onClick={() => handleStudentSelect(student)}
                className="p-4 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-gray-900">{student.name}</h4>
                    <p className="text-sm text-gray-600">
                      {student.studentId} • {student.career} • {student.semester}° Semestre
                    </p>
                    <p className="text-sm text-gray-500">{student.email}</p>
                  </div>
                  <button className="text-[#a10101] hover:text-[#8b0000] font-medium">
                    Ver Estado de Cuenta
                  </button>
                </div>
              </div>
            ))}
            {filteredStudents.length === 0 && searchTerm && (
              <p className="text-gray-500 text-center py-4">No se encontraron estudiantes</p>
            )}
          </div>
        )}
      </div>

      {/* Student Account Details */}
      {selectedStudent && (
        <div className="space-y-6">
          {/* Student Info */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center">
                <div className="bg-[#a10101] rounded-full p-3 mr-4">
                  <User className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{selectedStudent.name}</h3>
                  <p className="text-gray-600">
                    {selectedStudent.studentId} • {selectedStudent.career}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Adeudo Total</p>
                <p className="text-2xl font-bold text-[#a10101]">{formatCurrency(pendingAmount)}</p>
              </div>
            </div>
          </div>

          {/* Payment Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="bg-green-100 rounded-lg p-3 mr-4">
                  <CheckCircle className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Pagos Realizados</p>
                  <p className="text-2xl font-bold text-green-600">
                    {studentPayments.filter(p => p.status === 'paid').length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="bg-yellow-100 rounded-lg p-3 mr-4">
                  <Clock className="w-6 h-6 text-yellow-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Pagos Pendientes</p>
                  <p className="text-2xl font-bold text-yellow-600">
                    {studentPayments.filter(p => p.status === 'pending').length}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center">
                <div className="bg-red-100 rounded-lg p-3 mr-4">
                  <AlertCircle className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">Pagos Vencidos</p>
                  <p className="text-2xl font-bold text-red-600">
                    {studentPayments.filter(p => p.status === 'overdue').length}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Payments List */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900">Estado de Cuenta Detallado</h3>
            </div>

            <div className="divide-y divide-gray-200">
              {studentPayments.map((payment) => (
                <div key={payment.id} className="p-6">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-medium text-gray-900">{payment.concept}</h4>
                        {getStatusBadge(payment.status)}
                      </div>
                      
                      <p className="text-sm text-gray-600 mb-2">{payment.description}</p>
                      
                      <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-6 text-sm text-gray-600">
                        <div className="flex items-center">
                          <DollarSign className="w-4 h-4 mr-1" />
                          <span className="font-medium">Monto:</span> {formatCurrency(payment.amount)}
                        </div>
                        <div>
                          <span className="font-medium">Vencimiento:</span> {formatDate(payment.dueDate)}
                        </div>
                        {payment.paymentDate && (
                          <div>
                            <span className="font-medium">Pagado:</span> {formatDate(payment.paymentDate)}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="ml-6">
                      {payment.status === 'paid' ? (
                        <button
                          onClick={() => handlePaymentStatusChange(payment.id, 'pending')}
                          className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                          Marcar como Pendiente
                        </button>
                      ) : (
                        <button
                          onClick={() => handlePaymentStatusChange(payment.id, 'paid')}
                          className="px-4 py-2 bg-[#a10101] text-white rounded-lg hover:bg-[#8b0000] transition-colors"
                        >
                          Confirmar Pago
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Instructions */}
      {!selectedStudent && (
        <div className="bg-gray-50 rounded-lg p-12 text-center">
          <div className="text-gray-400 mb-4">
            <Search className="w-12 h-12 mx-auto" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Busca un estudiante</h3>
          <p className="text-gray-600">
            Utiliza la barra de búsqueda para encontrar un estudiante y ver su estado de cuenta.
          </p>
        </div>
      )}
    </div>
  );
}