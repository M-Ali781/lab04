import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Student } from '../../models/student.model';
import { GradeLabelPipe } from '../../pipes/grade-label.pipe';

@Component({
  selector: 'app-student-detail',
  standalone: true,
  imports: [CommonModule, GradeLabelPipe],
  template: `
    <div class="detail">
      <h3>{{ student().firstName }} {{ student().lastName }}</h3>
      <dl>
        <dt>Email</dt><dd>{{ student().email }}</dd>
        <dt>Note</dt><dd>{{ student().grade | number:'1.2-2' }} / 20 ({{ student().grade | gradeLabel }})</dd>
        <dt>Statut</dt><dd>{{ student().active ? 'Actif' : 'Inactif' }}</dd>
        @if (student().enrollmentDate) {
          <dt>Inscription</dt><dd>{{ student().enrollmentDate | date:'longDate' }}</dd>
        }
      </dl>
      <button type="button" class="delete" (click)="deleteEvent.emit(student())">Supprimer</button>
    </div>
  `,
  styles: [`
    .detail { border: 1px solid #ccc; border-radius: 8px; padding: 1rem; background: #f8f9ff; }
    dl { display: grid; grid-template-columns: 120px 1fr; gap: 0.25rem 0.5rem; margin: 0.5rem 0 1rem; }
    dt { font-weight: bold; }
    dd { margin: 0; }
    .delete { background: #e74c3c; color: white; border: 0; border-radius: 4px; padding: 0.4rem 0.8rem; cursor: pointer; }
  `]
})
export class StudentDetailComponent {
  student = input.required<Student>();
  deleteEvent = output<Student>();
}
