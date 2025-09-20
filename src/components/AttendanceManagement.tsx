import React, { useState, useEffect } from 'react';
import { Calendar, Users, CheckCircle, XCircle, Clock, Search } from 'lucide-react';
import { User, Department, Year } from '../types/User';
import { AttendanceRecord } from '../types/Attendance';

interface AttendanceManagementProps {
  user: User;
}

interface Student {
  id: string;
  name: string;
  rollNumber: string;
  department: Department;
  year: Year;
}

const AttendanceManagement: React.FC<AttendanceManagementProps> = ({ user }) => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedDepartment, setSelectedDepartment] = useState<Department>('B.A (TAMIL)');
  const [selectedYear, setSelectedYear] = useState<Year>('I');
  const [students, setStudents] = useState<Student[]>([]);
  const [attendance, setAttendance] = useState<{ [key: string]: 'present' | 'absent' | 'late' }>({});
  const [searchTerm, setSearchTerm] = useState('');

  const departments: Department[] = [
    'B.A (TAMIL)', 'B.A (ENGLISH)', 'B.B.A', 'B.C.A', 'B.COM', 
    'B.COM (COMPUTER APPLICATIONS)', 'B.Sc (MATHEMATICS)', 
    'B.Sc (COMPUTER SCIENCE)', 'B.Sc (PHYSICS)', 'M.A (ENGLISH)', 
    'M.COM', 'M.Sc (MATHEMATICS)', 'M.C.A'
  ];

  const years: Year[] = ['I', 'II', 'III'];

  useEffect(() => {
    loadStudents();
    loadAttendance();
  }, [selectedDepartment, selectedYear, selectedDate]);

  const loadStudents = () => {
    const savedStudents = JSON.parse(localStorage.getItem('gasc_students') || '[]');
    const filteredStudents = savedStudents
      .filter((student: any) => 
        student.department === selectedDepartment && 
        student.year === selectedYear
      )
      .filter((student: any) => 
        student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase())
      );
    setStudents(filteredStudents);
  };

  const loadAttendance = () => {
    const savedAttendance = JSON.parse(localStorage.getItem('gasc_attendance') || '[]');
    const todayAttendance: { [key: string]: 'present' | 'absent' | 'late' } = {};
    
    savedAttendance
      .filter((record: AttendanceRecord) => 
        record.date === selectedDate &&
        record.studentId.includes(selectedDepartment.replace(/[^A-Z]/g, '')) &&
        record.studentId.includes(selectedYear)
      )
      .forEach((record: AttendanceRecord) => {
        todayAttendance[record.studentId] = record.status;
      });
    
    setAttendance(todayAttendance);
  };

  const markAttendance = (studentId: string, status: 'present' | 'absent' | 'late') => {
    const newAttendance = { ...attendance, [studentId]: status };
    setAttendance(newAttendance);

    // Save to localStorage
    const savedAttendance = JSON.parse(localStorage.getItem('gasc_attendance') || '[]');
    const existingIndex = savedAttendance.findIndex((record: AttendanceRecord) => 
      record.studentId === studentId && record.date === selectedDate
    );

    const attendanceRecord: AttendanceRecord = {
      id: `${studentId}_${selectedDate}_${Date.now()}`,
      studentId,
      date: selectedDate,
      status,
      markedBy: user.id,
      timestamp: new Date().toISOString()
    };

    if (existingIndex >= 0) {
      savedAttendance[existingIndex] = attendanceRecord;
    } else {
      savedAttendance.push(attendanceRecord);
    }

    localStorage.setItem('gasc_attendance', JSON.stringify(savedAttendance));
  };

  const markAllPresent = () => {
    const newAttendance: { [key: string]: 'present' | 'absent' | 'late' } = {};
    students.forEach(student => {
      newAttendance[student.id] = 'present';
    });
    setAttendance(newAttendance);

    // Save all to localStorage
    const savedAttendance = JSON.parse(localStorage.getItem('gasc_attendance') || '[]');
    students.forEach(student => {
      const existingIndex = savedAttendance.findIndex((record: AttendanceRecord) => 
        record.studentId === student.id && record.date === selectedDate
      );

      const attendanceRecord: AttendanceRecord = {
        id: `${student.id}_${selectedDate}_${Date.now()}`,
        studentId: student.id,
        date: selectedDate,
        status: 'present',
        markedBy: user.id,
        timestamp: new Date().toISOString()
      };

      if (existingIndex >= 0) {
        savedAttendance[existingIndex] = attendanceRecord;
      } else {
        savedAttendance.push(attendanceRecord);
      }
    });

    localStorage.setItem('gasc_attendance', JSON.stringify(savedAttendance));
  };

  const getAttendanceStats = () => {
    const present = Object.values(attendance).filter(status => status === 'present').length;
    const absent = Object.values(attendance).filter(status => status === 'absent').length;
    const late = Object.values(attendance).filter(status => status === 'late').length;
    const total = students.length;
    const percentage = total > 0 ? Math.round((present / total) * 100) : 0;

    return { present, absent, late, total, percentage };
  };

  const stats = getAttendanceStats();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Calendar className="w-8 h-8 text-white" />
          <div>
            <h1 className="text-2xl font-bold text-white">Attendance Management</h1>
            <p className="text-white/70">Mark and manage student attendance</p>
          </div>
        </div>
        <button
          onClick={markAllPresent}
          className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-lg font-medium hover:from-green-600 hover:to-emerald-600 transition-all flex items-center space-x-2"
        >
          <CheckCircle className="w-4 h-4" />
          <span>Mark All Present</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
          <div className="text-center">
            <Users className="w-8 h-8 text-blue-400 mx-auto mb-2" />
            <p className="text-white/70 text-sm">Total</p>
            <p className="text-white text-2xl font-bold">{stats.total}</p>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
          <div className="text-center">
            <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-2" />
            <p className="text-white/70 text-sm">Present</p>
            <p className="text-white text-2xl font-bold">{stats.present}</p>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
          <div className="text-center">
            <XCircle className="w-8 h-8 text-red-400 mx-auto mb-2" />
            <p className="text-white/70 text-sm">Absent</p>
            <p className="text-white text-2xl font-bold">{stats.absent}</p>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
          <div className="text-center">
            <Clock className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
            <p className="text-white/70 text-sm">Late</p>
            <p className="text-white text-2xl font-bold">{stats.late}</p>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
          <div className="text-center">
            <div className="w-8 h-8 mx-auto mb-2 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white text-xs font-bold">
              %
            </div>
            <p className="text-white/70 text-sm">Percentage</p>
            <p className="text-white text-2xl font-bold">{stats.percentage}%</p>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
            />
          </div>
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">Department</label>
            <select
              value={selectedDepartment}
              onChange={(e) => setSelectedDepartment(e.target.value as Department)}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              {departments.map(dept => (
                <option key={dept} value={dept} className="bg-purple-900">{dept}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value as Year)}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              {years.map(year => (
                <option key={year} value={year} className="bg-purple-900">Year {year}</option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2">
            <label className="block text-white/80 text-sm font-medium mb-2">Search Students</label>
            <div className="relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-white/50" />
              <input
                type="text"
                placeholder="Search by name or roll number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Students List */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 overflow-hidden">
        <div className="px-6 py-4 bg-white/5 border-b border-white/10">
          <h3 className="text-lg font-semibold text-white">
            {selectedDepartment} - Year {selectedYear} ({new Date(selectedDate).toLocaleDateString()})
          </h3>
          <p className="text-white/70 text-sm">{students.length} students</p>
        </div>
        
        <div className="max-h-96 overflow-y-auto">
          {students.length === 0 ? (
            <div className="p-8 text-center text-white/70">
              No students found for the selected criteria
            </div>
          ) : (
            <div className="divide-y divide-white/10">
              {students.map((student) => (
                <div key={student.id} className="p-4 hover:bg-white/5 transition-all">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-white font-medium">{student.name}</p>
                        <p className="text-white/60 text-sm">{student.rollNumber}</p>
                      </div>
                    </div>
                    
                    <div className="flex space-x-2">
                      <button
                        onClick={() => markAttendance(student.id, 'present')}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                          attendance[student.id] === 'present'
                            ? 'bg-green-500 text-white'
                            : 'bg-green-500/20 text-green-300 hover:bg-green-500/30'
                        }`}
                      >
                        <CheckCircle className="w-4 h-4 inline mr-1" />
                        Present
                      </button>
                      <button
                        onClick={() => markAttendance(student.id, 'late')}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                          attendance[student.id] === 'late'
                            ? 'bg-yellow-500 text-white'
                            : 'bg-yellow-500/20 text-yellow-300 hover:bg-yellow-500/30'
                        }`}
                      >
                        <Clock className="w-4 h-4 inline mr-1" />
                        Late
                      </button>
                      <button
                        onClick={() => markAttendance(student.id, 'absent')}
                        className={`px-3 py-1 rounded-lg text-sm font-medium transition-all ${
                          attendance[student.id] === 'absent'
                            ? 'bg-red-500 text-white'
                            : 'bg-red-500/20 text-red-300 hover:bg-red-500/30'
                        }`}
                      >
                        <XCircle className="w-4 h-4 inline mr-1" />
                        Absent
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AttendanceManagement;