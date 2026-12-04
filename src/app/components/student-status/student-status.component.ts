import { Component, input } from '@angular/core';

@Component({
  selector: 'app-student-status',
  standalone: true,
  template: `
    @switch (getGrade()) {
      @case ('excellent') { <span class="status excellent">Excellent</span> }
      @case ('bien') { <span class="status bien">Bien</span> }
      @case ('passable') { <span class="status passable">Passable</span> }
      @default { <span class="status echec">Échec</span> }
    }
  `,
  styles: [`
    .status { padding: 0.1rem 0.5rem; border-radius: 10px; font-size: 0.75rem; color: white; }
    .excellent { background: #27ae60; }
    .bien { background: #2980b9; }
    .passable { background: #f39c12; }
    .echec { background: #e74c3c; }
  `]
})
export class StudentStatusComponent {
  grade = input.required<number>();

  getGrade(): string {
    const g = this.grade();
    if (g >= 18) return 'excellent';
    if (g >= 14) return 'bien';
    if (g >= 10) return 'passable';
    return 'echec';
  }
}
