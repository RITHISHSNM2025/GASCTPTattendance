import React, { useState, useEffect } from 'react';
import { BarChart3, Download, Calendar, TrendingUp, Users, FileText } from 'lucide-react';
import { User, Department, Year } from '../types/User';
import { AttendanceRecord, AttendanceStats } from '../types/Attendance';

interface AttendanceReportsProps {
  user: User;
}

interface StudentStats {
  id: string;
  name: string;
  rollNumber: string;
  department: Department;
  year: Year;
  stats: AttendanceStats;
}

const AttendanceReports: React.FC<AttendanceReportsProps> = ({ user }) => {
  const [selectedDepartment, setSelectedDepartment] = useState<Department | 'all'>('all');
  const [selectedYear, setSelectedYear] = useState<Year | 'all'>('all');
  const [startDate, setStartDate] = useState(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [reportData, setReportData] = useState<StudentStats[]>([]);

  const departments: Department[] = [
    'B.A (TAMIL)', 'B.A (ENGLISH)', 'B.B.A', 'B.C.A', 'B.COM', 
    'B.COM (COMPUTER APPLICATIONS)', 'B.Sc (MATHEMATICS)', 
    'B.Sc (COMPUTER SCIENCE)', 'B.Sc (PHYSICS)', 'M.A (ENGLISH)', 
    'M.COM', 'M.Sc (MATHEMATICS)', 'M.C.A'
  ];

  const years: Year[] = ['I', 'II', 'III'];

  useEffect(() => {
    generateReportData();
  }, [selectedDepartment, selectedYear, startDate, endDate]);

  const generateReportData = () => {
    const students = JSON.parse(localStorage.getItem('gasc_students') || '[]');
    const attendanceRecords = JSON.parse(localStorage.getItem('gasc_attendance') || '[]');

    const filteredStudents = students.filter((student: any) => {
      const deptMatch = selectedDepartment === 'all' || student.department === selectedDepartment;
      const yearMatch = selectedYear === 'all' || student.year === selectedYear;
      return deptMatch && yearMatch;
    });

    const studentStats: StudentStats[] = filteredStudents.map((student: any) => {
      const studentAttendance = attendanceRecords.filter((record: AttendanceRecord) => 
        record.studentId === student.id &&
        record.date >= startDate &&
        record.date <= endDate
      );

      const present = studentAttendance.filter((r: AttendanceRecord) => r.status === 'present').length;
      const absent = studentAttendance.filter((r: AttendanceRecord) => r.status === 'absent').length;
      const late = studentAttendance.filter((r: AttendanceRecord) => r.status === 'late').length;
      const total = present + absent + late;
      const percentage = total > 0 ? Math.round(((present + late * 0.5) / total) * 100) : 0;

      return {
        id: student.id,
        name: student.name,
        rollNumber: student.rollNumber,
        department: student.department,
        year: student.year,
        stats: {
          totalClasses: total,
          presentClasses: present,
          absentClasses: absent,
          lateClasses: late,
          percentage
        }
      };
    });

    setReportData(studentStats.sort((a, b) => b.stats.percentage - a.stats.percentage));
  };

  const getOverallStats = () => {
    const totalStudents = reportData.length;
    const totalClasses = reportData.reduce((sum, student) => sum + student.stats.totalClasses, 0);
    const totalPresent = reportData.reduce((sum, student) => sum + student.stats.presentClasses, 0);
    const avgAttendance = totalStudents > 0 
      ? Math.round(reportData.reduce((sum, student) => sum + student.stats.percentage, 0) / totalStudents)
      : 0;

    return { totalStudents, totalClasses, totalPresent, avgAttendance };
  };

  const getDepartmentStats = () => {
    const deptStats: { [key: string]: { students: number; avgAttendance: number } } = {};
    
    departments.forEach(dept => {
      const deptStudents = reportData.filter(s => s.department === dept);
      if (deptStudents.length > 0) {
        const avgAttendance = Math.round(
          deptStudents.reduce((sum, s) => sum + s.stats.percentage, 0) / deptStudents.length
        );
        deptStats[dept] = {
          students: deptStudents.length,
          avgAttendance
        };
      }
    });

    return deptStats;
  };

  const exportReport = () => {
    const csvContent = [
      ['Name', 'Roll Number', 'Department', 'Year', 'Total Classes', 'Present', 'Absent', 'Late', 'Percentage'].join(','),
      ...reportData.map(student => [
        student.name,
        student.rollNumber,
        student.department,
        student.year,
        student.stats.totalClasses,
        student.stats.presentClasses,
        student.stats.absentClasses,
        student.stats.lateClasses,
        `${student.stats.percentage}%`
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `GASC_Attendance_Report_${startDate}_to_${endDate}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const overallStats = getOverallStats();
  const departmentStats = getDepartmentStats();

  const getDepartmentColor = (dept: Department): string => {
    const colors = [
      'bg-red-500', 'bg-pink-500', 'bg-purple-500', 'bg-indigo-500',
      'bg-blue-500', 'bg-cyan-500', 'bg-teal-500', 'bg-green-500',
      'bg-lime-500', 'bg-yellow-500', 'bg-orange-500', 'bg-red-600', 'bg-violet-500'
    ];
    return colors[departments.indexOf(dept) % colors.length];
  };

  const getAttendanceColor = (percentage: number): string => {
    if (percentage >= 90) return 'text-green-400';
    if (percentage >= 80) return 'text-yellow-400';
    if (percentage >= 70) return 'text-orange-400';
    return 'text-red-400';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <BarChart3 className="w-8 h-8 text-white" />
          <div>
            <h1 className="text-2xl font-bold text-white">Attendance Reports</h1>
            <p className="text-white/70">Analyze attendance patterns and generate reports</p>
          </div>
        </div>
        <button
          onClick={exportReport}
          className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg font-medium hover:from-purple-600 hover:to-pink-600 transition-all flex items-center space-x-2"
        >
          <Download className="w-4 h-4" />
          <span>Export Report</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">Department</label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value as Department | 'all')}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              <option value="all" className="bg-purple-900">All Departments</option>
              {departments.map(dept => (
                <option key={dept} value={dept} className="bg-purple-900">{dept}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value as Year | 'all')}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              <option value="all" className="bg-purple-900">All Years</option>
              {years.map(year => (
                <option key={year} value={year} className="bg-purple-900">Year {year}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
            />
          </div>
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
            />
          </div>
        </div>
      </div>

      {/* Overall Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center space-x-3">
            <Users className="w-8 h-8 text-blue-400" />
            <div>
              <p className="text-white/70 text-sm">Total Students</p>
              <p className="text-white text-2xl font-bold">{overallStats.totalStudents}</p>
            </div>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center space-x-3">
            <Calendar className="w-8 h-8 text-green-400" />
            <div>
              <p className="text-white/70 text-sm">Total Classes</p>
              <p className="text-white text-2xl font-bold">{overallStats.totalClasses}</p>
            </div>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center space-x-3">
            <FileText className="w-8 h-8 text-purple-400" />
            <div>
              <p className="text-white/70 text-sm">Total Present</p>
              <p className="text-white text-2xl font-bold">{overallStats.totalPresent}</p>
            </div>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <div className="flex items-center space-x-3">
            <TrendingUp className="w-8 h-8 text-orange-400" />
            <div>
              <p className="text-white/70 text-sm">Avg Attendance</p>
              <p className={`text-2xl font-bold ${getAttendanceColor(overallStats.avgAttendance)}`}>
                {overallStats.avgAttendance}%
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Department Stats */}
      {Object.keys(departmentStats).length > 0 && (
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
          <h3 className="text-xl font-bold text-white mb-4">Department-wise Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(departmentStats).map(([dept, stats]) => (
              <div
                key={dept}
                className="bg-white/5 rounded-lg p-4 border border-white/10"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className={`px-2 py-1 rounded text-white text-xs font-medium ${getDepartmentColor(dept as Department)}`}>
                    {dept}
                  </span>
                  <span className="text-white/70 text-sm">{stats.students} students</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/80 text-sm">Avg Attendance</span>
                  <span className={`text-lg font-bold ${getAttendanceColor(stats.avgAttendance)}`}>
                    {stats.avgAttendance}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Student Reports */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 overflow-hidden">
        <div className="px-6 py-4 bg-white/5 border-b border-white/10">
          <h3 className="text-lg font-semibold text-white">Individual Student Reports</h3>
          <p className="text-white/70 text-sm">
            Period: {new Date(startDate).toLocaleDateString()} - {new Date(endDate).toLocaleDateString()}
          </p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="px-6 py-3 text-left text-white font-semibold">Student</th>
                <th className="px-6 py-3 text-left text-white font-semibold">Department</th>
                <th className="px-6 py-3 text-center text-white font-semibold">Total</th>
                <th className="px-6 py-3 text-center text-white font-semibold">Present</th>
                <th className="px-6 py-3 text-center text-white font-semibold">Absent</th>
                <th className="px-6 py-3 text-center text-white font-semibold">Late</th>
                <th className="px-6 py-3 text-center text-white font-semibold">Percentage</th>
              </tr>
            </thead>
            <tbody>
              {reportData.map((student) => (
                <tr key={student.id} className="border-t border-white/10 hover:bg-white/5 transition-all">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-xs font-semibold">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-white font-medium">{student.name}</p>
                        <p className="text-white/60 text-sm">{student.rollNumber}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-white text-xs font-medium ${getDepartmentColor(student.department)}`}>
                      {student.department}
                    </span>
                    <div className="text-white/60 text-xs mt-1">Year {student.year}</div>
                  </td>
                  <td className="px-6 py-4 text-center text-white">{student.stats.totalClasses}</td>
                  <td className="px-6 py-4 text-center text-green-400">{student.stats.presentClasses}</td>
                  <td className="px-6 py-4 text-center text-red-400">{student.stats.absentClasses}</td>
                  <td className="px-6 py-4 text-center text-yellow-400">{student.stats.lateClasses}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`text-lg font-bold ${getAttendanceColor(student.stats.percentage)}`}>
                      {student.stats.percentage}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AttendanceReports;