export interface Student {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  grade: number;
  active: boolean;
  enrollmentDate?: string;
}

export const STUDENTS: Student[] = [
  { id: 1, firstName: 'Alice', lastName: 'Dupont', email: 'alice@edu.com', grade: 16.5, active: true, enrollmentDate: '2024-09-15' },
  { id: 2, firstName: 'Bob', lastName: 'Martin', email: 'bob@edu.com', grade: 14.2, active: true, enrollmentDate: '2024-09-20' },
  { id: 3, firstName: 'Chloe', lastName: 'Moreau', email: 'chloe@edu.com', grade: 18.9, active: true, enrollmentDate: '2024-10-02' },
  { id: 4, firstName: 'David', lastName: 'Petit', email: 'david@edu.com', grade: 8.1, active: false, enrollmentDate: '2024-10-11' },
  { id: 5, firstName: 'Emma', lastName: 'Lefebvre', email: 'emma@edu.com', grade: 11.7, active: true, enrollmentDate: '2024-11-05' }
];
