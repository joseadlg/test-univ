import React, { useState } from 'react';
import { Plus, Edit, Trash2, Search, User, GraduationCap, Mail, Hash, Eye, EyeOff } from 'lucide-react';

// Simulamos el acceso a los programas académicos desde el contexto global
// En una implementación real, esto vendría de un contexto o estado global
const getAcademicPrograms = () => {
  // Esta función simula obtener los programas desde el sistema de configuración
  return [
    'Especialidad en Estética Facial y Corporal',
    'Licenciatura en Cosmetología',
    'Especialidad en Arte y Diseño en Micropigmentación',
    'Maestría en Educación',
    'Maestría en Administración',
    'Diplomado en Cuidados y Tratamientos de la Piel',
    'Diplomado en Delineado Permanente y Micropigmentación',
    'Diplomado en Técnicas Orientales de Relajación y Regulación para Micropigmentadores'
  ];
};

export default function StudentsManagement() {
  const [students, setStudents] = useState([
    {
      id: '1',
      studentId: '2021-001234',
      firstName: 'Juan Carlos',
      lastName: 'Pérez',
      motherLastName: 'González',
      email: 'juan.perez@kirei.edu',
      career: 'Licenciatura en Cosmetología',
      enrollmentSemester: '2021-1',
      currentSemester: 5,
      status: 'Activo'
    },
    {
      id: '2',
      studentId: '2021-001235',
      firstName: 'María Elena',
      lastName: 'González',
      motherLastName: 'Ruiz',
      email: 'maria.gonzalez@kirei.edu',
      career: 'Especialidad en Estética Facial y Corporal',
      enrollmentSemester: '2021-1',
      currentSemester: 5,
      status: 'Activo'
    },
    {
      id: '3',
      studentId: '2021-001236',
      firstName: 'Carlos Alberto',
      lastName: 'Ruiz',
      motherLastName: 'Martínez',
      email: 'carlos.ruiz@kirei.edu',
      career: 'Especialidad en Arte y Diseño en Micropigmentación',
      enrollmentSemester: '2021-1',
      currentSemester: 4,
      status: 'Activo'
    },
    {
      id: '4',
      studentId: '2020-001180',
      firstName: 'Ana Sofía',
      lastName: 'López',
      motherLastName: 'Hernández',
      email: 'ana.lopez@kirei.edu',
      career: 'Maestría en Administración',
      enrollmentSemester: '2020-2',
      currentSemester: 6,
      status: 'Activo'
    },
    {
      id: '5',
      studentId: '2019-001045',
      firstName: 'Luis Fernando',
      lastName: 'Martínez',
      motherLastName: 'Silva',
      email: 'luis.martinez@kirei.edu',
      career: 'Maestría en Educación',
      enrollmentSemester: '2019-1',
      currentSemester: 8,
      status: 'Egresado'
    }
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    motherLastName: '',
    studentId: '',
    email: '',
    password: '',
    career: '',
    enrollmentSemester: '',
    currentSemester: '',
    status: 'Activo'
  });

  // Obtenemos los programas académicos dinámicamente
  const careers = getAcademicPrograms();

  const semesters = [
    '2024-1', '2023-2', '2023-1', '2022-2', '2022-1', 
    '2021-2', '2021-1', '2020-2', '2020-1', '2019-2', '2019-1'
  ];

  const statusOptions = ['Activo', 'Inactivo', 'Baja Temporal', 'Egresado', 'Baja Definitiva'];

  const filteredStudents = students.filter(student =>
    student.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.motherLastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.studentId.includes(searchTerm) ||
    student.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (student = null) => {
    if (student) {
      setEditingStudent(student);
      setFormData({
        firstName: student.firstName,
        lastName: student.lastName,
        motherLastName: student.motherLastName,
        studentId: student.studentId,
        email: student.email,
        password: '',
        career: student.career,
        enrollmentSemester: student.enrollmentSemester,
        currentSemester: student.currentSemester.toString(),
        status: student.status
      });
    } else {
      setEditingStudent(null);
      setFormData({
        firstName: '',
        lastName: '',
        motherLastName: '',
        studentId: '',
        email: '',
        password: '',
        career: '',
        enrollmentSemester: '',
        currentSemester: '',
        status: 'Activo'
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingStudent(null);
    setShowPassword(false);
    setFormData({
      firstName: '',
      lastName: '',
      motherLastName: '',
      studentId: '',
      email: '',
      password: '',
      career: '',
      enrollmentSemester: '',
      currentSemester: '',
      status: 'Activo'
    });
  };

  const generateStudentId = () => {
    const year = new Date().getFullYear();
    const randomNum = Math.floor(Math.random() * 900000) + 100000;
    return `${year}-${randomNum}`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const studentData = {
      ...formData,
      currentSemester: parseInt(formData.currentSemester),
      studentId: editingStudent ? formData.studentId : generateStudentId()
    };

    if (editingStudent) {
      setStudents(students.map(student =>
        student.id === editingStudent.id
          ? { ...student, ...studentData }
          : student
      ));
    } else {
      const newStudent = {
        id: Date.now().toString(),
        ...studentData
      };
      setStudents([...students, newStudent]);
    }

    handleCloseModal();
  };

  const handleDelete = (studentId) => {
    const student = students.find(s => s.id === studentId);
    if (window.confirm(`¿Estás seguro de que deseas dar de baja a ${student.firstName} ${student.lastName}?`)) {
      setStudents(students.filter(student => student.id !== studentId));
    }
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      'Activo': 'bg-green-100 text-green-800',
      'Inactivo': 'bg-gray-100 text-gray-800',
      'Baja Temporal': 'bg-yellow-100 text-yellow-800',
      'Egresado': 'bg-blue-100 text-blue-800',
      'Baja Definitiva': 'bg-red-100 text-red-800'
    };
    
    return (
      <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[status] || 'bg-gray-100 text-gray-800'}`}>
        {status}
      </span>
    );
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Gestión de Estudiantes</h1>
        <p className="text-gray-600">Administra la información de todos los estudiantes de la universidad</p>
      </div>

      {/* Header Actions */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 space-y-4 sm:space-y-0">
        <div className="relative flex-1 max-w-md">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Buscar por nombre, apellidos o matrícula..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
          />
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center px-4 py-2 bg-[#a10101] text-white rounded-lg hover:bg-[#8b0000] transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Agregar Nuevo Alumno
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-blue-100 rounded-lg p-3 mr-4">
              <User className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Total Estudiantes</p>
              <p className="text-2xl font-bold text-gray-900">{students.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-green-100 rounded-lg p-3 mr-4">
              <GraduationCap className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Estudiantes Activos</p>
              <p className="text-2xl font-bold text-gray-900">
                {students.filter(s => s.status === 'Activo').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-purple-100 rounded-lg p-3 mr-4">
              <Hash className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Carreras</p>
              <p className="text-2xl font-bold text-gray-900">
                {new Set(students.map(s => s.career)).size}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <div className="flex items-center">
            <div className="bg-[#a10101] rounded-lg p-3 mr-4">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Egresados</p>
              <p className="text-2xl font-bold text-gray-900">
                {students.filter(s => s.status === 'Egresado').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Students Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Matrícula
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Nombre Completo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Carrera
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Semestre Actual
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Estatus
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Acciones
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{student.studentId}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="flex-shrink-0 h-10 w-10">
                        <div className="h-10 w-10 rounded-full bg-[#a10101] flex items-center justify-center">
                          <span className="text-sm font-medium text-white">
                            {student.firstName.charAt(0)}{student.lastName.charAt(0)}
                          </span>
                        </div>
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">
                          {student.firstName} {student.lastName} {student.motherLastName}
                        </div>
                        <div className="text-sm text-gray-500">{student.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{student.career}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{student.currentSemester}°</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(student.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleOpenModal(student)}
                        className="text-[#a10101] hover:text-[#8b0000] transition-colors"
                        title="Editar estudiante"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(student.id)}
                        className="text-red-600 hover:text-red-800 transition-colors"
                        title="Dar de baja estudiante"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-6">
                {editingStudent 
                  ? `Editar Información de ${editingStudent.firstName} ${editingStudent.lastName}`
                  : 'Registrar Nuevo Alumno'
                }
              </h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nombre(s) *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                      placeholder="Juan Carlos"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Apellido Paterno *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                      placeholder="Pérez"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Apellido Materno *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.motherLastName}
                      onChange={(e) => setFormData({ ...formData, motherLastName: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                      placeholder="González"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Matrícula
                    </label>
                    <input
                      type="text"
                      value={formData.studentId}
                      onChange={(e) => setFormData({ ...formData, studentId: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                      placeholder={editingStudent ? formData.studentId : "Se generará automáticamente"}
                      readOnly={!editingStudent}
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Correo Electrónico *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                      placeholder="estudiante@kirei.edu"
                    />
                  </div>
                  
                  {!editingStudent && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Contraseña Temporal *
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          required
                          value={formData.password}
                          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                          className="w-full px-3 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                          placeholder="Contraseña temporal"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4 text-gray-400" />
                          ) : (
                            <Eye className="h-4 w-4 text-gray-400" />
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Carrera *
                    </label>
                    <select
                      required
                      value={formData.career}
                      onChange={(e) => setFormData({ ...formData, career: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                    >
                      <option value="">Seleccionar carrera</option>
                      {careers.map(career => (
                        <option key={career} value={career}>{career}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Semestre de Ingreso *
                    </label>
                    <select
                      required
                      value={formData.enrollmentSemester}
                      onChange={(e) => setFormData({ ...formData, enrollmentSemester: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                    >
                      <option value="">Seleccionar semestre</option>
                      {semesters.map(semester => (
                        <option key={semester} value={semester}>{semester}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Semestre Actual *
                    </label>
                    <select
                      required
                      value={formData.currentSemester}
                      onChange={(e) => setFormData({ ...formData, currentSemester: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                    >
                      <option value="">Seleccionar semestre</option>
                      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(sem => (
                        <option key={sem} value={sem}>{sem}° Semestre</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Estatus *
                    </label>
                    <select
                      required
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                    >
                      {statusOptions.map(status => (
                        <option key={status} value={status}>{status}</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div className="flex justify-end space-x-3 pt-6 border-t border-gray-200">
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
                    {editingStudent ? 'Guardar Cambios' : 'Registrar Alumno'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}