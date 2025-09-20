import React from 'react';
import { Users, Calendar, TrendingUp, School, GraduationCap, UserCheck, Clock } from 'lucide-react';
import { User } from '../types/User';

interface DashboardHomeProps {
  user: User;
}

const DashboardHome: React.FC<DashboardHomeProps> = ({ user }) => {
  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const stats = [
    { title: 'Total Students', value: '2,847', icon: Users, color: 'from-blue-500 to-cyan-500' },
    { title: 'Present Today', value: '2,634', icon: UserCheck, color: 'from-green-500 to-emerald-500' },
    { title: 'Attendance Rate', value: '92.5%', icon: TrendingUp, color: 'from-purple-500 to-pink-500' },
    { title: 'Total Departments', value: '13', icon: School, color: 'from-orange-500 to-red-500' }
  ];

  const recentActivities = [
    { action: 'Attendance marked for B.Sc (Computer Science) Year III', time: '2 minutes ago', type: 'attendance' },
    { action: 'New student registered in M.A (English)', time: '15 minutes ago', type: 'registration' },
    { action: 'Monthly report generated for B.COM', time: '1 hour ago', type: 'report' },
    { action: 'Attendance marked for B.C.A Year II', time: '2 hours ago', type: 'attendance' }
  ];

  const departments = [
    { name: 'B.A (TAMIL)', students: 245, color: 'bg-red-500' },
    { name: 'B.A (ENGLISH)', students: 198, color: 'bg-pink-500' },
    { name: 'B.B.A', students: 167, color: 'bg-purple-500' },
    { name: 'B.C.A', students: 234, color: 'bg-indigo-500' },
    { name: 'B.COM', students: 312, color: 'bg-blue-500' },
    { name: 'B.COM (COMPUTER APPLICATIONS)', students: 189, color: 'bg-cyan-500' },
    { name: 'B.Sc (MATHEMATICS)', students: 156, color: 'bg-teal-500' },
    { name: 'B.Sc (COMPUTER SCIENCE)', students: 278, color: 'bg-green-500' },
    { name: 'B.Sc (PHYSICS)', students: 134, color: 'bg-lime-500' },
    { name: 'M.A (ENGLISH)', students: 78, color: 'bg-yellow-500' },
    { name: 'M.COM', students: 92, color: 'bg-orange-500' },
    { name: 'M.Sc (MATHEMATICS)', students: 67, color: 'bg-red-600' },
    { name: 'M.C.A', students: 89, color: 'bg-violet-500' }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 rounded-2xl p-8 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-3xl font-bold mb-2">Welcome back, {user.name}!</h2>
            <p className="text-white/90 text-lg">{today}</p>
            <p className="text-white/80">GASC Attendance Management System</p>
          </div>
          <div className="hidden md:block">
            <GraduationCap className="w-24 h-24 text-white/20" />
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 hover:transform hover:scale-105 transition-all"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-lg bg-gradient-to-r ${stat.color}`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">{stat.value}</span>
            </div>
            <h3 className="text-white/80 font-medium">{stat.title}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activities */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center">
            <Clock className="w-5 h-5 mr-2" />
            Recent Activities
          </h3>
          <div className="space-y-4">
            {recentActivities.map((activity, index) => (
              <div
                key={index}
                className="flex items-start space-x-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
              >
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'attendance' ? 'bg-green-500' :
                  activity.type === 'registration' ? 'bg-blue-500' : 'bg-purple-500'
                }`} />
                <div className="flex-1">
                  <p className="text-white text-sm">{activity.action}</p>
                  <p className="text-white/60 text-xs">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Department Overview */}
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center">
            <School className="w-5 h-5 mr-2" />
            Department Overview
          </h3>
          <div className="space-y-3 max-h-64 overflow-y-auto">
            {departments.map((dept, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-all"
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-3 h-3 rounded-full ${dept.color}`} />
                  <span className="text-white text-sm font-medium">{dept.name}</span>
                </div>
                <span className="text-white/80 text-sm">{dept.students} students</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;