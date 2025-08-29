import React from 'react';
import { Bell, LogOut, User } from 'lucide-react';
import ConnectionStatus from './ConnectionStatus';

interface HeaderProps {
  user: any;
  onLogout: () => void;
  notifications: number;
}

export default function Header({ user, onLogout, notifications }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <div className="w-10 h-10 bg-[#a10101] rounded-lg flex items-center justify-center mr-3">
                <span className="text-white font-bold text-lg">UK</span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Universidad Kirei</h1>
                <p className="text-sm text-gray-600">Sistema Académico</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <ConnectionStatus />
            
            <button className="relative p-2 text-gray-600 hover:text-[#a10101] transition-colors">
              <Bell className="w-6 h-6" />
              {notifications > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#a10101] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {notifications}
                </span>
              )}
            </button>

            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-[#a10101] rounded-full flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-medium text-gray-900">{user?.name}</p>
                <p className="text-xs text-gray-600">
                  {user?.role === 'student' ? 'Estudiante' : 'Administrador'}
                </p>
              </div>
            </div>

            <button
              onClick={onLogout}
              className="p-2 text-gray-600 hover:text-[#a10101] transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}