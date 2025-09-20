import React, { useState } from 'react';
import { LogOut, Users, Calendar, BarChart3, Settings, School, GraduationCap, UserCheck } from 'lucide-react';
import { User } from '../types/User';
import StudentsManagement from './StudentsManagement';
import AttendanceManagement from './AttendanceManagement';
import AttendanceReports from './AttendanceReports';
import DashboardHome from './DashboardHome';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState('home');

  const navigation = [
    { id: 'home', name: 'Dashboard', icon: BarChart3, adminOnly: false },
    { id: 'students', name: 'Students', icon: Users, adminOnly: true },
    { id: 'attendance', name: 'Attendance', icon: UserCheck, adminOnly: false },
    { id: 'reports', name: 'Reports', icon: Calendar, adminOnly: false },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <DashboardHome user={user} />;
      case 'students':
        return <StudentsManagement user={user} />;
      case 'attendance':
        return <AttendanceManagement user={user} />;
      case 'reports':
        return <AttendanceReports user={user} />;
      default:
        return <DashboardHome user={user} />;
    }
  };

  const getRoleColor = (role: string) => {
    switch (role) {
      case 'principal': return 'from-purple-500 to-pink-500';
      case 'hod': return 'from-blue-500 to-cyan-500';
      case 'faculty': return 'from-green-500 to-teal-500';
      case 'student': return 'from-orange-500 to-red-500';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* Header */}
      <header className="bg-white/10 backdrop-blur-lg border-b border-white/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <School className="w-8 h-8 text-white" />
                <div>
                  <h1 className="text-xl font-bold text-white">GASC</h1>
                  <p className="text-white/70 text-sm">Government Arts and Science College TPT</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className={`px-4 py-2 rounded-full bg-gradient-to-r ${getRoleColor(user.role)} text-white text-sm font-medium`}>
                {user.role === 'student' && <GraduationCap className="w-4 h-4 inline mr-2" />}
                {user.name}
              </div>
              <button
                onClick={onLogout}
                className="bg-red-500/20 hover:bg-red-500/30 text-white px-4 py-2 rounded-lg transition-all border border-red-500/30"
              >
                <LogOut className="w-4 h-4 inline mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar Navigation */}
          <div className="w-64 space-y-2">
            {navigation
              .filter(nav => !nav.adminOnly || user.role !== 'student')
              .map((nav) => (
                <button
                  key={nav.id}
                  onClick={() => setActiveTab(nav.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all ${
                    activeTab === nav.id
                      ? 'bg-white/20 text-white shadow-lg border border-white/30'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <nav.icon className="w-5 h-5" />
                  <span className="font-medium">{nav.name}</span>
                </button>
              ))}
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {renderContent()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;