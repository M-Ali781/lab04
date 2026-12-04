import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormationService } from '../../services/formation.service';

@Component({
  selector: 'app-formations-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page">
      <h1>Formations</h1>
      <ul class="list">
        @for (formation of formations.getAll(); track formation.id) {
          <li>
            <a [routerLink]="['/formations', formation.id]">{{ formation.titre }}</a>
            <span>{{ formation.categorie }}</span>
          </li>
        }
      </ul>
    </section>
  `,
  styles: [`
    .page { padding: 2rem; }
    .list { list-style: none; padding: 0; max-width: 640px; }
    li { display: flex; justify-content: space-between; padding: 0.75rem 1rem; background: white; border: 1px solid #e5e5e5; border-radius: 8px; margin-bottom: 0.5rem; }
    a { color: #1a237e; font-weight: 600; text-decoration: none; }
    span { color: #777; font-size: 0.8rem; }
  `]
})
export class FormationsPageComponent {
  readonly formations = inject(FormationService);
}
