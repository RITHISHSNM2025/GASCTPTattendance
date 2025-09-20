import React, { useState, useEffect } from 'react';
import { LogIn, User, Mail, Lock, School, GraduationCap } from 'lucide-react';
import { User as UserType, UserRole, Department, Year } from '../types/User';
import { initializeDefaultUsers } from '../utils/userManager';

interface LoginPageProps {
  onLogin: (user: UserType) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [loginType, setLoginType] = useState<'admin' | 'student'>('admin');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [department, setDepartment] = useState<Department>('B.A (TAMIL)');
  const [year, setYear] = useState<Year>('I');
  const [error, setError] = useState('');

  const departments: Department[] = [
    'B.A (TAMIL)', 'B.A (ENGLISH)', 'B.B.A', 'B.C.A', 'B.COM', 
    'B.COM (COMPUTER APPLICATIONS)', 'B.Sc (MATHEMATICS)', 
    'B.Sc (COMPUTER SCIENCE)', 'B.Sc (PHYSICS)', 'M.A (ENGLISH)', 
    'M.COM', 'M.Sc (MATHEMATICS)', 'M.C.A'
  ];

  const years: Year[] = ['I', 'II', 'III'];

  useEffect(() => {
    initializeDefaultUsers();
  }, []);

  const handleLogin = () => {
    const users = JSON.parse(localStorage.getItem('gasc_users') || '[]');
    
    if (loginType === 'admin') {
      const user = users.find((u: UserType) => 
        u.username === username && 
        (u.role === 'principal' || u.role === 'hod' || u.role === 'faculty')
      );
      
      if (user) {
        onLogin(user);
      } else {
        setError('Invalid admin credentials');
      }
    } else {
      // Student login
      const studentUsername = `${department.toLowerCase().replace(/[^a-z0-9]/g, '')}_year${year.toLowerCase()}`;
      
      if (username === studentUsername && password === 'student123') {
        const studentUser: UserType = {
          id: `student_${department}_${year}_${Date.now()}`,
          username: studentUsername,
          email: `${studentUsername}@gasc.edu`,
          name: `${department} Year ${year} Student`,
          role: 'student',
          department,
          year,
          createdAt: new Date().toISOString()
        };
        onLogin(studentUser);
      } else {
        setError('Invalid student credentials');
      }
    }
  };

  const getDepartmentColor = (dept: Department): string => {
    const colors = [
      'from-red-400 to-pink-500',
      'from-pink-400 to-purple-500',
      'from-purple-400 to-indigo-500',
      'from-indigo-400 to-blue-500',
      'from-blue-400 to-cyan-500',
      'from-cyan-400 to-teal-500',
      'from-teal-400 to-green-500',
      'from-green-400 to-lime-500',
      'from-lime-400 to-yellow-500',
      'from-yellow-400 to-orange-500',
      'from-orange-400 to-red-500',
      'from-rose-400 to-pink-500',
      'from-violet-400 to-purple-500'
    ];
    return colors[departments.indexOf(dept) % colors.length];
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/20 backdrop-blur-lg mb-4">
            <School className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">GASC</h1>
          <p className="text-white/80 text-lg">Government Arts and Science College TPT</p>
          <p className="text-white/70">Attendance Management System</p>
        </div>

        {/* Login Form */}
        <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-8 shadow-2xl border border-white/20">
          {/* Login Type Selector */}
          <div className="flex mb-6 bg-white/10 rounded-lg p-1">
            <button
              onClick={() => setLoginType('admin')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                loginType === 'admin'
                  ? 'bg-white text-purple-600 shadow-lg'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <User className="w-4 h-4 inline mr-2" />
              Admin/Faculty
            </button>
            <button
              onClick={() => setLoginType('student')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-all ${
                loginType === 'student'
                  ? 'bg-white text-purple-600 shadow-lg'
                  : 'text-white hover:bg-white/10'
              }`}
            >
              <GraduationCap className="w-4 h-4 inline mr-2" />
              Student
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-100 text-sm">
              {error}
            </div>
          )}

          {loginType === 'student' && (
            <>
              <div className="mb-4">
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Department
                </label>
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value as Department)}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
                >
                  {departments.map((dept) => (
                    <option key={dept} value={dept} className="bg-purple-900">
                      {dept}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4">
                <label className="block text-white/80 text-sm font-medium mb-2">
                  Year
                </label>
                <select
                  value={year}
                  onChange={(e) => setYear(e.target.value as Year)}
                  className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
                >
                  {years.map((yr) => (
                    <option key={yr} value={yr} className="bg-purple-900">
                      Year {yr}
                    </option>
                  ))}
                </select>
              </div>

              <div className="mb-4 p-3 bg-blue-500/20 border border-blue-500/30 rounded-lg">
                <p className="text-blue-100 text-sm">
                  <strong>Username:</strong> {department.toLowerCase().replace(/[^a-z0-9]/g, '')}_year{year.toLowerCase()}
                </p>
                <p className="text-blue-100 text-sm">
                  <strong>Password:</strong> student123
                </p>
              </div>
            </>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                <Mail className="w-4 h-4 inline mr-2" />
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
                placeholder="Enter your username"
                required
              />
            </div>

            <div>
              <label className="block text-white/80 text-sm font-medium mb-2">
                <Lock className="w-4 h-4 inline mr-2" />
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
                placeholder="Enter your password"
                required
              />
            </div>
          </div>

          <button
            onClick={handleLogin}
            className="w-full mt-6 bg-gradient-to-r from-yellow-400 to-orange-500 text-white py-3 rounded-lg font-semibold hover:from-yellow-500 hover:to-orange-600 transform hover:scale-105 transition-all shadow-lg"
          >
            <LogIn className="w-5 h-5 inline mr-2" />
            Login to GASC
          </button>

          {loginType === 'admin' && (
            <div className="mt-4 p-3 bg-green-500/20 border border-green-500/30 rounded-lg">
              <p className="text-green-100 text-xs">
                <strong>Default Admin:</strong> admin / password<br />
                <strong>Principal:</strong> principal / principal123<br />
                <strong>HOD:</strong> hod_cs / hod123
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;