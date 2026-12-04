import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Student } from '../../models/student.model';
import { HighlightDirective } from '../../directives/highlight.directive';
import { GradeLabelPipe } from '../../pipes/grade-label.pipe';

@Component({
  selector: 'app-student-card',
  standalone: true,
  imports: [CommonModule, HighlightDirective, GradeLabelPipe],
  template: `
    <div class="student-card" [appHighlight]="student().grade < 10 ? 'red' : 'green'">
      <h3>{{ student().firstName | uppercase }} {{ student().lastName | uppercase }}</h3>
      <p><strong>Email :</strong> {{ student().email }}</p>
      <p>
        <strong>Note :</strong> {{ student().grade | number:'1.2-2' }} / 20
        <span class="badge">{{ student().grade | gradeLabel }}</span>
      </p>
      @if (student().enrollmentDate) {
        <p><strong>Inscrit le :</strong> {{ student().enrollmentDate | date:'longDate' }}</p>
      }
      <div class="actions">
        <button type="button" class="details" (click)="view.emit(student())">Voir détails</button>
        <button type="button" class="delete" (click)="remove.emit(student())">Supprimer</button>
      </div>
    </div>
  `,
  styles: [`
    .student-card { border: 1px solid #ddd; border-radius: 8px; padding: 1rem; margin-bottom: 1rem; box-shadow: 0 2px 4px rgba(0,0,0,0.1); transition: transform 0.2s; }
    .student-card:hover { transform: translateY(-2px); }
    h3 { margin: 0 0 0.5rem; }
    p { margin: 0.25rem 0; }
    .badge { margin-left: 0.5rem; font-size: 0.75rem; padding: 0.1rem 0.4rem; border-radius: 10px; background: #1a237e; color: white; }
    .actions { display: flex; gap: 0.5rem; margin-top: 0.75rem; }
    button { border: 0; border-radius: 4px; padding: 0.35rem 0.7rem; cursor: pointer; color: white; }
    .details { background: #3f51b5; }
    .delete { background: #e74c3c; }
  `]
})
export class StudentCardComponent {
  student = input.required<Student>();
  view = output<Student>();
  remove = output<Student>();
}
