import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student.service';
import { StudentListComponent } from '../../components/student-list/student-list.component';
import { StudentStatusComponent } from '../../components/student-status/student-status.component';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-management',
  standalone: true,
  imports: [CommonModule, FormsModule, StudentListComponent, StudentStatusComponent],
  template: `
    <div class="dashboard">
      <h2>Gestion des Étudiants (EduManager)</h2>

      <div class="stats-cards">
        <div class="card">Total : <strong>{{ service.totalStudents() }}</strong></div>
        <div class="card">Moyenne : <strong>{{ service.averageGrade() }} / 20</strong></div>
        <div class="card">Admis : <strong>{{ service.successCount() }}</strong></div>
      </div>

      <div class="toolbar">
        <input
          type="search"
          placeholder="Rechercher un étudiant..."
          [ngModel]="service.searchTerm()"
          (ngModelChange)="service.searchTerm.set($event)" />
        <label>
          Statut :
          <select [ngModel]="statusFilter()" (ngModelChange)="statusFilter.set($event)">
            <option value="all">Tous</option>
            <option value="Excellent">Excellent</option>
            <option value="Bien">Bien</option>
            <option value="Passable">Passable</option>
            <option value="Échec">Échec</option>
          </select>
        </label>
        <button type="button" (click)="service.resetStudents()">Réinitialiser</button>
      </div>

      @if (selectedStudent(); as student) {
        <div class="selected">
          <app-student-status [grade]="student.grade" />
          <span> Sélection : {{ student.firstName }} {{ student.lastName }}</span>
          <button type="button" (click)="selectedStudent.set(null)">Fermer</button>
        </div>
      }

      <app-student-list
        [students]="visibleStudents()"
        (select)="selectedStudent.set($event)"
        (remove)="service.deleteStudent($event.id)" />

      <h3>Ajouter un étudiant</h3>
      <form (submit)="addStudent(); $event.preventDefault()" class="student-form">
        <input type="text" [(ngModel)]="newFirstName" name="firstName" placeholder="Prénom" required />
        <input type="text" [(ngModel)]="newLastName" name="lastName" placeholder="Nom" required />
        <input type="email" [(ngModel)]="newEmail" name="email" placeholder="Email" required />
        <input type="number" [(ngModel)]="newGrade" name="grade" min="0" max="20" required />
        <button type="submit" class="btn-add">Ajouter l'étudiant</button>
      </form>
    </div>
  `,
  styles: [`
    .dashboard { font-family: sans-serif; padding: 20px; max-width: 1000px; margin: auto; }
    .stats-cards { display: flex; gap: 15px; margin-bottom: 20px; flex-wrap: wrap; }
    .card { background: #f4f4f9; padding: 15px; border-radius: 8px; flex: 1; text-align: center; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
    .toolbar { display: flex; gap: 10px; align-items: center; margin-bottom: 20px; flex-wrap: wrap; }
    .toolbar input { flex: 1; min-width: 200px; padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }
    .toolbar select, button { padding: 0.5rem; border-radius: 4px; border: 1px solid #ccc; }
    .selected { display: flex; gap: 10px; align-items: center; background: #eef1ff; padding: 0.5rem 1rem; border-radius: 6px; margin-bottom: 1rem; }
    .student-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 10px; }
    .student-form input { padding: 0.5rem; border: 1px solid #ccc; border-radius: 4px; }
    button { background: #e74c3c; color: white; border: none; padding: 5px 10px; border-radius: 4px; cursor: pointer; }
    button:hover { background: #c0392b; }
  `]
})
export class StudentManagementComponent {
  readonly service = inject(StudentService);

  readonly selectedStudent = signal<Student | null>(null);
  readonly statusFilter = signal<string>('all');

  newFirstName = '';
  newLastName = '';
  newEmail = '';
  newGrade = 10;

  visibleStudents(): Student[] {
    const status = this.statusFilter();
    const list = this.service.filteredStudents();
    if (status === 'all') return list;
    return list.filter(s => this.label(s.grade) === status);
  }

  addStudent(): void {
    if (!this.newFirstName || !this.newLastName) return;
    this.service.addStudent({
      firstName: this.newFirstName,
      lastName: this.newLastName,
      email: this.newEmail,
      grade: Number(this.newGrade),
      active: true,
      enrollmentDate: new Date().toISOString().slice(0, 10)
    });
    this.newFirstName = '';
    this.newLastName = '';
    this.newEmail = '';
    this.newGrade = 10;
  }

  private label(grade: number): string {
    if (grade >= 18) return 'Excellent';
    if (grade >= 14) return 'Bien';
    if (grade >= 10) return 'Passable';
    return 'Échec';
  }
}
