import { Injectable, computed, signal } from '@angular/core';
import { Student, STUDENTS } from '../models/student.model';

@Injectable({ providedIn: 'root' })
export class StudentService {
  private studentsSignal = signal<Student[]>([...STUDENTS]);

  readonly students = this.studentsSignal.asReadonly();

  readonly totalStudents = computed(() => this.students().length);

  readonly averageGrade = computed(() => {
    const list = this.students();
    if (list.length === 0) return 0;
    const sum = list.reduce((acc, s) => acc + s.grade, 0);
    return Number((sum / list.length).toFixed(2));
  });

  readonly successCount = computed(() => this.students().filter(s => s.grade >= 10).length);

  searchTerm = signal('');

  readonly filteredStudents = computed(() => {
    const query = this.searchTerm().toLowerCase().trim();
    const list = this.students();
    if (!query) return list;
    return list.filter(s =>
      s.firstName.toLowerCase().includes(query) ||
      s.lastName.toLowerCase().includes(query) ||
      s.email.toLowerCase().includes(query)
    );
  });

  addStudent(student: Omit<Student, 'id'>): void {
    this.studentsSignal.update(list => [...list, { ...student, id: Date.now() }]);
  }

  deleteStudent(id: number): void {
    this.studentsSignal.update(list => list.filter(s => s.id !== id));
  }

  getStudentById(id: number): Student | undefined {
    return this.students().find(s => s.id === id);
  }

  resetStudents(): void {
    this.studentsSignal.set([...STUDENTS]);
  }
}
