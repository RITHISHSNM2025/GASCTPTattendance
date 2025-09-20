import React, { useState, useEffect } from 'react';
import { Plus, Search, Edit, Trash2, Users, GraduationCap, Mail, Phone } from 'lucide-react';
import { User, Department, Year } from '../types/User';

interface StudentsManagementProps {
  user: User;
}

interface Student {
  id: string;
  name: string;
  email: string;
  rollNumber: string;
  department: Department;
  year: Year;
  phoneNumber: string;
  createdAt: string;
}

const StudentsManagement: React.FC<StudentsManagementProps> = ({ user }) => {
  const [students, setStudents] = useState<Student[]>([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDepartment, setSelectedDepartment] = useState<Department | 'all'>('all');
  const [selectedYear, setSelectedYear] = useState<Year | 'all'>('all');

  const departments: Department[] = [
    'B.A (TAMIL)', 'B.A (ENGLISH)', 'B.B.A', 'B.C.A', 'B.COM', 
    'B.COM (COMPUTER APPLICATIONS)', 'B.Sc (MATHEMATICS)', 
    'B.Sc (COMPUTER SCIENCE)', 'B.Sc (PHYSICS)', 'M.A (ENGLISH)', 
    'M.COM', 'M.Sc (MATHEMATICS)', 'M.C.A'
  ];

  const years: Year[] = ['I', 'II', 'III'];

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = () => {
    const savedStudents = localStorage.getItem('gasc_students');
    if (savedStudents) {
      setStudents(JSON.parse(savedStudents));
    } else {
      // Initialize with sample data
      const sampleStudents = generateSampleStudents();
      setStudents(sampleStudents);
      localStorage.setItem('gasc_students', JSON.stringify(sampleStudents));
    }
  };

  const generateSampleStudents = (): Student[] => {
    const sampleStudents: Student[] = [];
    
    departments.forEach((dept, deptIndex) => {
      const isPG = dept.startsWith('M.');
      const maxYear = isPG ? 2 : 3;
      
      for (let yearNum = 1; yearNum <= maxYear; yearNum++) {
        const year = yearNum === 1 ? 'I' : yearNum === 2 ? 'II' : 'III';
        const studentsPerYear = Math.floor(Math.random() * 50) + 20;
        
        for (let i = 1; i <= studentsPerYear; i++) {
          sampleStudents.push({
            id: `${dept.replace(/[^A-Z]/g, '')}_${year}_${i.toString().padStart(3, '0')}`,
            name: `Student ${i} ${dept.split(' ')[0]} Yr${year}`,
            email: `student${i}.${dept.toLowerCase().replace(/[^a-z]/g, '')}.yr${year.toLowerCase()}@gasc.edu`,
            rollNumber: `${deptIndex + 1}${yearNum}${i.toString().padStart(3, '0')}`,
            department: dept,
            year: year,
            phoneNumber: `+91 ${Math.floor(Math.random() * 9000000000) + 1000000000}`,
            createdAt: new Date().toISOString()
          });
        }
      }
    });
    
    return sampleStudents;
  };

  const filteredStudents = students.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.rollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         student.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDepartment = selectedDepartment === 'all' || student.department === selectedDepartment;
    const matchesYear = selectedYear === 'all' || student.year === selectedYear;
    
    return matchesSearch && matchesDepartment && matchesYear;
  });

  const getDepartmentColor = (dept: Department): string => {
    const colors = [
      'bg-red-500', 'bg-pink-500', 'bg-purple-500', 'bg-indigo-500',
      'bg-blue-500', 'bg-cyan-500', 'bg-teal-500', 'bg-green-500',
      'bg-lime-500', 'bg-yellow-500', 'bg-orange-500', 'bg-red-600', 'bg-violet-500'
    ];
    return colors[departments.indexOf(dept) % colors.length];
  };

  const AddStudentModal = () => {
    const [newStudent, setNewStudent] = useState({
      name: '',
      email: '',
      rollNumber: '',
      department: 'B.A (TAMIL)' as Department,
      year: 'I' as Year,
      phoneNumber: ''
    });

    const handleSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      const student: Student = {
        id: `student_${Date.now()}`,
        ...newStudent,
        createdAt: new Date().toISOString()
      };
      
      const updatedStudents = [...students, student];
      setStudents(updatedStudents);
      localStorage.setItem('gasc_students', JSON.stringify(updatedStudents));
      setShowAddModal(false);
      setNewStudent({
        name: '',
        email: '',
        rollNumber: '',
        department: 'B.A (TAMIL)',
        year: 'I',
        phoneNumber: ''
      });
    };

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 w-full max-w-md border border-white/20">
          <h3 className="text-xl font-bold text-white mb-4">Add New Student</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Student Name"
              value={newStudent.name}
              onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
              required
            />
            <input
              type="email"
              placeholder="Email"
              value={newStudent.email}
              onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
              required
            />
            <input
              type="text"
              placeholder="Roll Number"
              value={newStudent.rollNumber}
              onChange={(e) => setNewStudent({...newStudent, rollNumber: e.target.value})}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
              required
            />
            <select
              value={newStudent.department}
              onChange={(e) => setNewStudent({...newStudent, department: e.target.value as Department})}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              {departments.map(dept => (
                <option key={dept} value={dept} className="bg-purple-900">{dept}</option>
              ))}
            </select>
            <select
              value={newStudent.year}
              onChange={(e) => setNewStudent({...newStudent, year: e.target.value as Year})}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
            >
              {years.map(year => (
                <option key={year} value={year} className="bg-purple-900">Year {year}</option>
              ))}
            </select>
            <input
              type="tel"
              placeholder="Phone Number"
              value={newStudent.phoneNumber}
              onChange={(e) => setNewStudent({...newStudent, phoneNumber: e.target.value})}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
              required
            />
            <div className="flex space-x-3">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-green-500 to-emerald-500 text-white py-2 rounded-lg font-medium hover:from-green-600 hover:to-emerald-600 transition-all"
              >
                Add Student
              </button>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="flex-1 bg-gray-500/20 text-white py-2 rounded-lg font-medium hover:bg-gray-500/30 transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Users className="w-8 h-8 text-white" />
          <div>
            <h1 className="text-2xl font-bold text-white">Students Management</h1>
            <p className="text-white/70">Manage all students across departments</p>
          </div>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="bg-gradient-to-r from-green-500 to-emerald-500 text-white px-4 py-2 rounded-lg font-medium hover:from-green-600 hover:to-emerald-600 transition-all flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add Student</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
          <div className="flex items-center space-x-3">
            <Users className="w-8 h-8 text-blue-400" />
            <div>
              <p className="text-white/70 text-sm">Total Students</p>
              <p className="text-white text-2xl font-bold">{students.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
          <div className="flex items-center space-x-3">
            <GraduationCap className="w-8 h-8 text-green-400" />
            <div>
              <p className="text-white/70 text-sm">UG Students</p>
              <p className="text-white text-2xl font-bold">{students.filter(s => !s.department.startsWith('M.')).length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
          <div className="flex items-center space-x-3">
            <GraduationCap className="w-8 h-8 text-purple-400" />
            <div>
              <p className="text-white/70 text-sm">PG Students</p>
              <p className="text-white text-2xl font-bold">{students.filter(s => s.department.startsWith('M.')).length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-lg rounded-xl p-4 border border-white/20">
          <div className="flex items-center space-x-3">
            <Users className="w-8 h-8 text-orange-400" />
            <div>
              <p className="text-white/70 text-sm">Departments</p>
              <p className="text-white text-2xl font-bold">{departments.length}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-white/50" />
            <input
              type="text"
              placeholder="Search students..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
          </div>
          <select
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value as Department | 'all')}
            className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            <option value="all" className="bg-purple-900">All Departments</option>
            {departments.map(dept => (
              <option key={dept} value={dept} className="bg-purple-900">{dept}</option>
            ))}
          </select>
          <select
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value as Year | 'all')}
            className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            <option value="all" className="bg-purple-900">All Years</option>
            {years.map(year => (
              <option key={year} value={year} className="bg-purple-900">Year {year}</option>
            ))}
          </select>
          <div className="text-white/70 flex items-center">
            Showing {filteredStudents.length} students
          </div>
        </div>
      </div>

      {/* Students List */}
      <div className="bg-white/10 backdrop-blur-lg rounded-xl border border-white/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-white/5">
              <tr>
                <th className="px-6 py-4 text-left text-white font-semibold">Student</th>
                <th className="px-6 py-4 text-left text-white font-semibold">Roll Number</th>
                <th className="px-6 py-4 text-left text-white font-semibold">Department</th>
                <th className="px-6 py-4 text-left text-white font-semibold">Year</th>
                <th className="px-6 py-4 text-left text-white font-semibold">Contact</th>
                <th className="px-6 py-4 text-left text-white font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => (
                <tr key={student.id} className="border-t border-white/10 hover:bg-white/5 transition-all">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-semibold">
                        {student.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-white font-medium">{student.name}</p>
                        <p className="text-white/60 text-sm flex items-center">
                          <Mail className="w-3 h-3 mr-1" />
                          {student.email}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-white">{student.rollNumber}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-white text-xs font-medium ${getDepartmentColor(student.department)}`}>
                      {student.department}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-white/20 rounded text-white text-sm">
                      Year {student.year}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-white/80 text-sm flex items-center">
                      <Phone className="w-3 h-3 mr-1" />
                      {student.phoneNumber}
                    </p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex space-x-2">
                      <button className="text-blue-400 hover:text-blue-300 transition-colors">
                        <Edit className="w-4 h-4" />
                      </button>
                      <button className="text-red-400 hover:text-red-300 transition-colors">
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

      {showAddModal && <AddStudentModal />}
    </div>
  );
};

export default StudentsManagement;