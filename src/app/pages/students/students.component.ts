import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentManagementComponent } from '../../components/student-management/student-management.component';

@Component({
  selector: 'app-students-page',
  standalone: true,
  imports: [RouterLink, StudentManagementComponent],
  template: `
    <section class="page">
      <div class="page-head">
        <h1>Liste des étudiants</h1>
        <a routerLink="/students/new" class="btn">+ Nouvel étudiant</a>
      </div>
      <app-student-management />
    </section>
  `,
  styles: [`
    .page { padding: 2rem; }
    .page-head { display: flex; justify-content: space-between; align-items: center; }
    .btn { background: #3f51b5; color: white; text-decoration: none; padding: 0.5rem 1rem; border-radius: 6px; }
  `]
})
export class StudentsPageComponent {}
