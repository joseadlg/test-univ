import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import Header from './components/Header';
import Navigation from './components/Navigation';
import StudentDashboard from './components/student/Dashboard';
import Grades from './components/student/Grades';
import Kardex from './components/student/Kardex';
import Enrollment from './components/student/Enrollment';
import Schedule from './components/student/Schedule';
import Payments from './components/student/Payments';
import Calendar from './components/student/Calendar';
import AdminDashboard from './components/admin/AdminDashboard';
import SubjectsManagement from './components/admin/SubjectsManagement';
import GradesManagement from './components/admin/GradesManagement';
import PaymentsManagement from './components/admin/PaymentsManagement';
import CalendarManagement from './components/admin/CalendarManagement';
import ReportsManagement from './components/admin/ReportsManagement';
import SystemSettings from './components/admin/SystemSettings';
import StudentsManagement from './components/admin/StudentsManagement';

// Mock users for demo
const mockUsers = {
  'estudiante@kirei.edu': {
    id: '1',
    email: 'estudiante@kirei.edu',
    name: 'Juan Carlos Pérez',
    role: 'student' as const,
    studentId: '2021-001234',
    semester: 5,
    career: 'Ingeniería en Sistemas Computacionales'
  },
  'admin@kirei.edu': {
    id: '2',
    email: 'admin@kirei.edu',
    name: 'María Elena González',
    role: 'admin' as const
  }
};

function App() {
  const [user, setUser] = useState<any>(null);
  const [activeSection, setActiveSection] = useState('dashboard');

  const handleLogin = (email: string, password: string) => {
    // Simple mock authentication
    const mockUser = mockUsers[email as keyof typeof mockUsers];
    if (mockUser && (password === 'password123' || password === 'admin123')) {
      setUser(mockUser);
    } else {
      alert('Credenciales incorrectas. Usa las credenciales de prueba mostradas en el formulario.');
    }
  };

  const handleLogout = () => {
    setUser(null);
    setActiveSection('dashboard');
  };

  const renderContent = () => {
    if (user?.role === 'student') {
      switch (activeSection) {
        case 'dashboard':
          return <StudentDashboard user={user} />;
        case 'grades':
          return <Grades />;
        case 'kardex':
          return <Kardex />;
        case 'enrollment':
          return <Enrollment />;
        case 'schedule':
          return <Schedule />;
        case 'payments':
          return <Payments />;
        case 'calendar':
          return <Calendar />;
        default:
          return <StudentDashboard user={user} />;
      }
    } else if (user?.role === 'admin') {
      switch (activeSection) {
        case 'dashboard':
          return <AdminDashboard />;
        case 'students':
          return <StudentsManagement />;
        case 'subjects':
          return <SubjectsManagement />;
        case 'grades-management':
          return <GradesManagement />;
        case 'payments-management':
          return <PaymentsManagement />;
        case 'calendar-management':
          return <CalendarManagement />;
        case 'reports':
          return <ReportsManagement />;
        case 'settings':
          return <SystemSettings />;
        default:
          return <AdminDashboard />;
      }
    }
  };

  if (!user) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} onLogout={handleLogout} notifications={3} />
      <div className="flex">
        <Navigation
          userRole={user.role}
          activeSection={activeSection}
          onSectionChange={setActiveSection}
        />
        <main className="flex-1">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;