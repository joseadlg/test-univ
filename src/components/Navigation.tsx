import React from 'react';
import { 
  Home, 
  GraduationCap, 
  Calendar, 
  CreditCard, 
  Clock, 
  BookOpen,
  Users,
  Settings,
  BarChart3,
  FileText
} from 'lucide-react';

interface NavigationProps {
  userRole: 'student' | 'admin';
  activeSection: string;
  onSectionChange: (section: string) => void;
}

export default function Navigation({ userRole, activeSection, onSectionChange }: NavigationProps) {
  const studentMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'grades', label: 'Calificaciones', icon: GraduationCap },
    { id: 'kardex', label: 'Kardex', icon: FileText },
    { id: 'enrollment', label: 'Inscripciones', icon: BookOpen },
    { id: 'schedule', label: 'Horario', icon: Clock },
    { id: 'payments', label: 'Pagos', icon: CreditCard },
    { id: 'calendar', label: 'Calendario', icon: Calendar },
  ];

  const adminMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'students', label: 'Estudiantes', icon: Users },
    { id: 'subjects', label: 'Materias', icon: BookOpen },
    { id: 'grades-management', label: 'Calificaciones', icon: GraduationCap },
    { id: 'payments-management', label: 'Pagos', icon: CreditCard },
    { id: 'calendar-management', label: 'Calendario', icon: Calendar },
    { id: 'reports', label: 'Reportes', icon: BarChart3 },
    { id: 'settings', label: 'Configuración', icon: Settings },
  ];

  const menuItems = userRole === 'student' ? studentMenuItems : adminMenuItems;

  return (
    <nav className="bg-white shadow-sm border-r border-gray-200 w-64 min-h-screen">
      <div className="p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onSectionChange(item.id)}
                  className={`w-full flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    activeSection === item.id
                      ? 'bg-[#a10101] text-white'
                      : 'text-gray-700 hover:bg-gray-100 hover:text-[#a10101]'
                  }`}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  {item.label}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}