import React, { useState } from 'react';
import { Save, Plus, Edit, Trash2, Settings, Calendar, Building, Users, BookOpen } from 'lucide-react';

export default function SystemSettings() {
  const [activeTab, setActiveTab] = useState('periods');
  const [showModal, setShowModal] = useState(false);
  const [editingItem, setEditingItem] = useState(null);

  const [periods, setPeriods] = useState([
    {
      id: '1',
      name: 'Semestre Enero-Junio 2024',
      startDate: '2024-01-15',
      endDate: '2024-06-15',
      status: 'active'
    },
    {
      id: '2',
      name: 'Semestre Agosto-Diciembre 2023',
      startDate: '2023-08-15',
      endDate: '2023-12-15',
      status: 'completed'
    },
    {
      id: '3',
      name: 'Semestre Agosto-Diciembre 2024',
      startDate: '2024-08-15',
      endDate: '2024-12-15',
      status: 'planned'
    }
  ]);

  const [academicPrograms, setAcademicPrograms] = useState([
    { id: '1', name: 'Especialidad en Estética Facial y Corporal' },
    { id: '2', name: 'Licenciatura en Cosmetología' },
    { id: '3', name: 'Especialidad en Arte y Diseño en Micropigmentación' },
    { id: '4', name: 'Maestría en Educación' },
    { id: '5', name: 'Maestría en Administración' },
    { id: '6', name: 'Diplomado en Cuidados y Tratamientos de la Piel' },
    { id: '7', name: 'Diplomado en Delineado Permanente y Micropigmentación' },
    { id: '8', name: 'Diplomado en Técnicas Orientales de Relajación y Regulación para Micropigmentadores' }
  ]);

  const [newProgramName, setNewProgramName] = useState('');
  const [editingProgram, setEditingProgram] = useState(null);
  const [editProgramName, setEditProgramName] = useState('');

  const [institutionData, setInstitutionData] = useState({
    name: 'Universidad Kirei',
    address: 'Av. Educación 123, Ciudad Universitaria',
    phone: '+52 (55) 1234-5678',
    email: 'contacto@kirei.edu',
    website: 'www.kirei.edu',
    rector: 'Dr. María Elena Rodríguez'
  });

  const [roles, setRoles] = useState([
    {
      id: '1',
      name: 'Administrador General',
      permissions: ['all'],
      description: 'Acceso completo al sistema'
    },
    {
      id: '2',
      name: 'Coordinador Académico',
      permissions: ['students', 'grades', 'subjects'],
      description: 'Gestión académica y estudiantil'
    },
    {
      id: '3',
      name: 'Administrador Financiero',
      permissions: ['payments', 'reports'],
      description: 'Gestión de pagos y reportes financieros'
    }
  ]);

  const [formData, setFormData] = useState({});

  const tabs = [
    { id: 'periods', label: 'Períodos Escolares', icon: Calendar },
    { id: 'institution', label: 'Datos Institucionales', icon: Building },
    { id: 'roles', label: 'Gestión de Roles', icon: Users },
    { id: 'programs', label: 'Oferta Académica', icon: BookOpen }
  ];

  const handleOpenModal = (type, item = null) => {
    setEditingItem(item);
    if (item) {
      setFormData({ ...item });
    } else {
      if (type === 'period') {
        setFormData({ name: '', startDate: '', endDate: '', status: 'planned' });
      } else if (type === 'role') {
        setFormData({ name: '', permissions: [], description: '' });
      }
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingItem(null);
    setFormData({});
  };

  const handleSubmitPeriod = (e) => {
    e.preventDefault();
    if (editingItem) {
      setPeriods(periods.map(period =>
        period.id === editingItem.id ? { ...period, ...formData } : period
      ));
    } else {
      const newPeriod = {
        id: Date.now().toString(),
        ...formData
      };
      setPeriods([...periods, newPeriod]);
    }
    handleCloseModal();
  };

  const handleSubmitRole = (e) => {
    e.preventDefault();
    if (editingItem) {
      setRoles(roles.map(role =>
        role.id === editingItem.id ? { ...role, ...formData } : role
      ));
    } else {
      const newRole = {
        id: Date.now().toString(),
        ...formData
      };
      setRoles([...roles, newRole]);
    }
    handleCloseModal();
  };

  const handleDeletePeriod = (periodId) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este período?')) {
      setPeriods(periods.filter(period => period.id !== periodId));
    }
  };

  const handleDeleteRole = (roleId) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este rol?')) {
      setRoles(roles.filter(role => role.id !== roleId));
    }
  };

  const handleSaveInstitution = () => {
    alert('Datos institucionales guardados exitosamente');
  };

  const handleAddProgram = () => {
    if (newProgramName.trim()) {
      const newProgram = {
        id: Date.now().toString(),
        name: newProgramName.trim()
      };
      setAcademicPrograms([...academicPrograms, newProgram]);
      setNewProgramName('');
    }
  };

  const handleEditProgram = (program) => {
    setEditingProgram(program.id);
    setEditProgramName(program.name);
  };

  const handleSaveEditProgram = (programId) => {
    if (editProgramName.trim()) {
      setAcademicPrograms(academicPrograms.map(program =>
        program.id === programId
          ? { ...program, name: editProgramName.trim() }
          : program
      ));
      setEditingProgram(null);
      setEditProgramName('');
    }
  };

  const handleCancelEdit = () => {
    setEditingProgram(null);
    setEditProgramName('');
  };

  const handleDeleteProgram = (programId) => {
    const program = academicPrograms.find(p => p.id === programId);
    if (window.confirm(`¿Estás seguro de que deseas eliminar el programa "${program.name}"?`)) {
      setAcademicPrograms(academicPrograms.filter(program => program.id !== programId));
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active':
        return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">Activo</span>;
      case 'completed':
        return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-gray-100 text-gray-800">Completado</span>;
      case 'planned':
        return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">Planeado</span>;
      default:
        return null;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('es-MX');
  };

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Configuración del Sistema</h1>
        <p className="text-gray-600">Administra los parámetros generales del sistema</p>
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-6">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center py-4 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.id
                      ? 'border-[#a10101] text-[#a10101]'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-2" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Periods Tab */}
        {activeTab === 'periods' && (
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Períodos Escolares</h3>
              <button
                onClick={() => handleOpenModal('period')}
                className="flex items-center px-4 py-2 bg-[#a10101] text-white rounded-lg hover:bg-[#8b0000] transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                Crear Período
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Período</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha Inicio</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Fecha Fin</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Estado</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {periods.map((period) => (
                    <tr key={period.id}>
                      <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{period.name}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-600">{formatDate(period.startDate)}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-gray-600">{formatDate(period.endDate)}</td>
                      <td className="px-6 py-4 whitespace-nowrap">{getStatusBadge(period.status)}</td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleOpenModal('period', period)}
                            className="text-[#a10101] hover:text-[#8b0000]"
                          >
                            <Edit className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeletePeriod(period.id)}
                            className="text-red-600 hover:text-red-800"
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
        )}

        {/* Institution Tab */}
        {activeTab === 'institution' && (
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Datos Institucionales</h3>
              <button
                onClick={handleSaveInstitution}
                className="flex items-center px-4 py-2 bg-[#a10101] text-white rounded-lg hover:bg-[#8b0000] transition-colors"
              >
                <Save className="w-4 h-4 mr-2" />
                Guardar Cambios
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nombre de la Institución
                </label>
                <input
                  type="text"
                  value={institutionData.name}
                  onChange={(e) => setInstitutionData({ ...institutionData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Rector/Director
                </label>
                <input
                  type="text"
                  value={institutionData.rector}
                  onChange={(e) => setInstitutionData({ ...institutionData, rector: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Dirección
                </label>
                <input
                  type="text"
                  value={institutionData.address}
                  onChange={(e) => setInstitutionData({ ...institutionData, address: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Teléfono
                </label>
                <input
                  type="tel"
                  value={institutionData.phone}
                  onChange={(e) => setInstitutionData({ ...institutionData, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Institucional
                </label>
                <input
                  type="email"
                  value={institutionData.email}
                  onChange={(e) => setInstitutionData({ ...institutionData, email: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Sitio Web
                </label>
                <input
                  type="url"
                  value={institutionData.website}
                  onChange={(e) => setInstitutionData({ ...institutionData, website: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                />
              </div>
            </div>
          </div>
        )}

        {/* Roles Tab */}
        {activeTab === 'roles' && (
          <div className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Gestión de Roles</h3>
              <button
                onClick={() => handleOpenModal('role')}
                className="flex items-center px-4 py-2 bg-[#a10101] text-white rounded-lg hover:bg-[#8b0000] transition-colors"
              >
                <Plus className="w-4 h-4 mr-2" />
                Crear Rol
              </button>
            </div>

            <div className="space-y-4">
              {roles.map((role) => (
                <div key={role.id} className="bg-gray-50 rounded-lg p-4">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h4 className="text-lg font-medium text-gray-900">{role.name}</h4>
                      <p className="text-gray-600 mb-2">{role.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {role.permissions.map((permission, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800"
                          >
                            {permission === 'all' ? 'Todos los permisos' : permission}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleOpenModal('role', role)}
                        className="text-[#a10101] hover:text-[#8b0000]"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteRole(role.id)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Academic Programs Tab */}
        {activeTab === 'programs' && (
          <div className="p-6">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Gestión de Oferta Académica</h3>
              <p className="text-gray-600">Administra los programas académicos que ofrece la universidad</p>
            </div>

            {/* Add New Program */}
            <div className="bg-gray-50 rounded-lg p-4 mb-6">
              <h4 className="text-md font-medium text-gray-900 mb-3">Agregar Nuevo Programa</h4>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={newProgramName}
                  onChange={(e) => setNewProgramName(e.target.value)}
                  placeholder="Nombre del nuevo programa académico"
                  className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                  onKeyPress={(e) => e.key === 'Enter' && handleAddProgram()}
                />
                <button
                  onClick={handleAddProgram}
                  disabled={!newProgramName.trim()}
                  className="px-4 py-2 bg-[#a10101] text-white rounded-lg hover:bg-[#8b0000] disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                >
                  <Plus className="w-4 h-4 mr-2 inline" />
                  Agregar Programa
                </button>
              </div>
            </div>

            {/* Programs List */}
            <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50">
                <h4 className="text-md font-medium text-gray-900">
                  Programas Académicos Actuales ({academicPrograms.length})
                </h4>
              </div>
              
              <div className="divide-y divide-gray-200">
                {academicPrograms.map((program) => (
                  <div key={program.id} className="px-6 py-4 flex items-center justify-between hover:bg-gray-50">
                    <div className="flex-1">
                      {editingProgram === program.id ? (
                        <div className="flex gap-3">
                          <input
                            type="text"
                            value={editProgramName}
                            onChange={(e) => setEditProgramName(e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') handleSaveEditProgram(program.id);
                              if (e.key === 'Escape') handleCancelEdit();
                            }}
                            autoFocus
                          />
                          <button
                            onClick={() => handleSaveEditProgram(program.id)}
                            className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                          >
                            Guardar
                          </button>
                          <button
                            onClick={handleCancelEdit}
                            className="px-3 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                          >
                            Cancelar
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center">
                          <BookOpen className="w-5 h-5 text-[#a10101] mr-3" />
                          <span className="text-gray-900 font-medium">{program.name}</span>
                        </div>
                      )}
                    </div>
                    
                    {editingProgram !== program.id && (
                      <div className="flex space-x-2 ml-4">
                        <button
                          onClick={() => handleEditProgram(program)}
                          className="p-2 text-[#a10101] hover:bg-red-50 rounded-lg transition-colors"
                          title="Editar programa"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProgram(program.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          title="Eliminar programa"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
                
                {academicPrograms.length === 0 && (
                  <div className="px-6 py-8 text-center text-gray-500">
                    <BookOpen className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p>No hay programas académicos registrados</p>
                    <p className="text-sm">Agrega el primer programa usando el formulario de arriba</p>
                  </div>
                )}
              </div>
            </div>

            {/* Statistics */}
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <div className="flex items-center">
                  <BookOpen className="w-8 h-8 text-blue-600 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-blue-600">Total de Programas</p>
                    <p className="text-2xl font-bold text-blue-900">{academicPrograms.length}</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-green-50 rounded-lg p-4">
                <div className="flex items-center">
                  <BookOpen className="w-8 h-8 text-green-600 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-green-600">Licenciaturas</p>
                    <p className="text-2xl font-bold text-green-900">
                      {academicPrograms.filter(p => p.name.toLowerCase().includes('licenciatura')).length}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-purple-50 rounded-lg p-4">
                <div className="flex items-center">
                  <BookOpen className="w-8 h-8 text-purple-600 mr-3" />
                  <div>
                    <p className="text-sm font-medium text-purple-600">Maestrías</p>
                    <p className="text-2xl font-bold text-purple-900">
                      {academicPrograms.filter(p => p.name.toLowerCase().includes('maestría')).length}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              {editingItem ? 'Editar' : 'Crear'} {activeTab === 'periods' ? 'Período' : 'Rol'}
            </h3>
            
            {activeTab === 'periods' ? (
              <form onSubmit={handleSubmitPeriod} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nombre del Período
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name || ''}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                    placeholder="ej. Semestre Enero-Junio 2024"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fecha de Inicio
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.startDate || ''}
                    onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fecha de Fin
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.endDate || ''}
                    onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Estado
                  </label>
                  <select
                    value={formData.status || 'planned'}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                  >
                    <option value="planned">Planeado</option>
                    <option value="active">Activo</option>
                    <option value="completed">Completado</option>
                  </select>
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
                    {editingItem ? 'Actualizar' : 'Crear'}
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSubmitRole} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nombre del Rol
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name || ''}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                    placeholder="ej. Coordinador Académico"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Descripción
                  </label>
                  <textarea
                    value={formData.description || ''}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#a10101] focus:border-[#a10101]"
                    placeholder="Descripción del rol..."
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
                    {editingItem ? 'Actualizar' : 'Crear'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}