import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentService } from '../../services/student.service';
import { FormationService } from '../../services/formation.service';
import { GradeLabelPipe } from '../../pipes/grade-label.pipe';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [RouterLink, GradeLabelPipe],
  template: `
    <section class="page">
      <h1>Tableau de bord</h1>
      <div class="grid">
        <div class="stat"><span class="value">{{ students.totalStudents() }}</span><span class="label">Étudiants</span></div>
        <div class="stat"><span class="value">{{ students.averageGrade() }}</span><span class="label">Moyenne générale</span></div>
        <div class="stat"><span class="value">{{ students.successCount() }}</span><span class="label">Étudiants admis</span></div>
        <div class="stat"><span class="value">{{ formations.getAll().length }}</span><span class="label">Formations</span></div>
      </div>

      <h2>Derniers étudiants</h2>
      <table>
        <thead><tr><th>Nom</th><th>Note</th><th>Statut</th></tr></thead>
        <tbody>
          @for (student of students.students().slice(0, 4); track student.id) {
            <tr>
              <td><a [routerLink]="['/students', student.id]">{{ student.firstName }} {{ student.lastName }}</a></td>
              <td>{{ student.grade }} / 20</td>
              <td>{{ student.grade | gradeLabel }}</td>
            </tr>
          }
        </tbody>
      </table>
    </section>
  `,
  styles: [`
    .page { padding: 2rem; }
    h1 { margin-top: 0; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); gap: 1rem; margin-bottom: 2rem; }
    .stat { background: white; border: 1px solid #e0e0e0; border-radius: 10px; padding: 1.25rem; display: flex; flex-direction: column; gap: 0.25rem; box-shadow: 0 2px 6px rgba(0,0,0,0.06); }
    .value { font-size: 1.8rem; font-weight: bold; color: #1a237e; }
    .label { color: #666; font-size: 0.85rem; }
    table { width: 100%; border-collapse: collapse; background: white; }
    th, td { text-align: left; padding: 0.6rem 0.8rem; border-bottom: 1px solid #eee; }
    th { background: #f5f6ff; }
    a { color: #1a237e; }
  `]
})
export class DashboardPageComponent {
  readonly students = inject(StudentService);
  readonly formations = inject(FormationService);
}
