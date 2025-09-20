import { User, Department } from '../types/User';

export const initializeDefaultUsers = () => {
  const existingUsers = localStorage.getItem('gasc_users');
  if (existingUsers) return;

  const defaultUsers: User[] = [
    {
      id: 'admin_001',
      username: 'admin',
      email: 'admin@gasc.edu',
      name: 'System Administrator',
      role: 'principal',
      createdAt: new Date().toISOString()
    },
    {
      id: 'principal_001',
      username: 'principal',
      email: 'principal@gasc.edu',
      name: 'Dr. Principal GASC',
      role: 'principal',
      createdAt: new Date().toISOString()
    },
    {
      id: 'hod_cs_001',
      username: 'hod_cs',
      email: 'hod.cs@gasc.edu',
      name: 'HOD Computer Science',
      role: 'hod',
      departments: ['B.Sc (COMPUTER SCIENCE)', 'B.C.A', 'M.C.A'] as Department[],
      createdAt: new Date().toISOString()
    },
    {
      id: 'hod_english_001',
      username: 'hod_english',
      email: 'hod.english@gasc.edu',
      name: 'HOD English',
      role: 'hod',
      departments: ['B.A (ENGLISH)', 'M.A (ENGLISH)'] as Department[],
      createdAt: new Date().toISOString()
    },
    {
      id: 'hod_commerce_001',
      username: 'hod_commerce',
      email: 'hod.commerce@gasc.edu',
      name: 'HOD Commerce',
      role: 'hod',
      departments: ['B.COM', 'B.COM (COMPUTER APPLICATIONS)', 'B.B.A', 'M.COM'] as Department[],
      createdAt: new Date().toISOString()
    },
    {
      id: 'hod_mathematics_001',
      username: 'hod_mathematics',
      email: 'hod.mathematics@gasc.edu',
      name: 'HOD Mathematics',
      role: 'hod',
      departments: ['B.Sc (MATHEMATICS)', 'M.Sc (MATHEMATICS)'] as Department[],
      createdAt: new Date().toISOString()
    },
    {
      id: 'faculty_001',
      username: 'faculty1',
      email: 'faculty1@gasc.edu',
      name: 'Faculty Member 1',
      role: 'faculty',
      departments: ['B.A (TAMIL)', 'B.A (ENGLISH)'] as Department[],
      createdAt: new Date().toISOString()
    },
    {
      id: 'faculty_002',
      username: 'faculty2',
      email: 'faculty2@gasc.edu',
      name: 'Faculty Member 2',
      role: 'faculty',
      departments: ['B.Sc (PHYSICS)', 'B.Sc (COMPUTER SCIENCE)'] as Department[],
      createdAt: new Date().toISOString()
    }
  ];

  localStorage.setItem('gasc_users', JSON.stringify(defaultUsers));
};