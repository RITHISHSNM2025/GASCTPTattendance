export type UserRole = 'principal' | 'hod' | 'faculty' | 'student';

export type Department = 
  | 'B.A (TAMIL)'
  | 'B.A (ENGLISH)'
  | 'B.B.A'
  | 'B.C.A'
  | 'B.COM'
  | 'B.COM (COMPUTER APPLICATIONS)'
  | 'B.Sc (MATHEMATICS)'
  | 'B.Sc (COMPUTER SCIENCE)'
  | 'B.Sc (PHYSICS)'
  | 'M.A (ENGLISH)'
  | 'M.COM'
  | 'M.Sc (MATHEMATICS)'
  | 'M.C.A';

export type Year = 'I' | 'II' | 'III';

export interface User {
  id: string;
  username: string;
  email: string;
  name: string;
  role: UserRole;
  department?: Department;
  year?: Year;
  createdAt: string;
}

export interface Student extends User {
  role: 'student';
  department: Department;
  year: Year;
  rollNumber: string;
}

export interface Faculty extends User {
  role: 'faculty' | 'hod' | 'principal';
  departments: Department[];
}