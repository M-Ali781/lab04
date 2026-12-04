import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student.service';
import { GradeLabelPipe } from '../../pipes/grade-label.pipe';

@Component({
  selector: 'app-student-detail-page',
  standalone: true,
  imports: [CommonModule, RouterLink, GradeLabelPipe],
  template: `
    <section class="page">
      @if (student) {
        <a routerLink="/students">← Retour à la liste</a>
        <h1>{{ student.firstName }} {{ student.lastName }}</h1>
        <ul>
          <li><strong>Email :</strong> {{ student.email }}</li>
          <li><strong>Note :</strong> {{ student.grade }} / 20 ({{ student.grade | gradeLabel }})</li>
          <li><strong>Statut :</strong> {{ student.active ? 'Actif' : 'Inactif' }}</li>
          @if (student.enrollmentDate) {
            <li><strong>Inscription :</strong> {{ student.enrollmentDate | date:'longDate' }}</li>
          }
        </ul>
        <button type="button" (click)="deactivate()">Désactiver l'étudiant</button>
      } @else {
        <p>Étudiant introuvable.</p>
        <a routerLink="/students">Retour à la liste</a>
      }
    </section>
  `,
  styles: [`
    .page { padding: 2rem; }
    ul { background: white; padding: 1rem 1.5rem; border-radius: 8px; list-style: none; max-width: 480px; }
    li { padding: 0.35rem 0; }
    button { margin-top: 1rem; background: #e74c3c; color: white; border: 0; padding: 0.5rem 1rem; border-radius: 6px; cursor: pointer; }
  `]
})
export class StudentDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly service = inject(StudentService);

  readonly student = this.service.getStudentById(Number(this.route.snapshot.paramMap.get('id')));

  deactivate(): void {
    if (this.student) {
      this.student.active = false;
      this.router.navigate(['/students']);
    }
  }
}
