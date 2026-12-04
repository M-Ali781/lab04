import { Component, input, output } from '@angular/core';
import { Student } from '../../models/student.model';
import { StudentCardComponent } from '../student-card/student-card.component';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [StudentCardComponent],
  template: `
    @if (students().length === 0) {
      <div class="empty-state">
        <p>🔍 Aucun étudiant ne correspond à votre recherche.</p>
      </div>
    } @else {
      <div class="student-list">
        @for (student of students(); track student.id) {
          <app-student-card
            [student]="student"
            (view)="select.emit($event)"
            (remove)="remove.emit($event)" />
        }
      </div>
    }
  `,
  styles: [`
    .student-list { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); }
    .empty-state { text-align: center; padding: 2rem; color: #666; background: #fafafa; border-radius: 8px; }
  `]
})
export class StudentListComponent {
  students = input.required<Student[]>();
  select = output<Student>();
  remove = output<Student>();
}
