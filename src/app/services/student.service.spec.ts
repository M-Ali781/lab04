import { TestBed } from '@angular/core/testing';
import { StudentService } from './student.service';

describe('StudentService', () => {
  let service: StudentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudentService);
  });

  it('should expose computed statistics', () => {
    expect(service.totalStudents()).toBe(5);
    expect(service.averageGrade()).toBeGreaterThan(0);
    expect(service.successCount()).toBe(4);
  });

  it('should add and delete a student', () => {
    service.addStudent({ firstName: 'Test', lastName: 'User', email: 'test@edu.com', grade: 13, active: true });
    expect(service.totalStudents()).toBe(6);

    const added = service.students().find(s => s.firstName === 'Test');
    service.deleteStudent(added!.id);
    expect(service.totalStudents()).toBe(5);
  });

  it('should filter students by search term', () => {
    service.searchTerm.set('alice');
    expect(service.filteredStudents().length).toBe(1);
    expect(service.filteredStudents()[0].firstName).toBe('Alice');
  });
});
