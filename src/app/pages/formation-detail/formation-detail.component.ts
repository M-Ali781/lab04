import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormationService } from '../../services/formation.service';

@Component({
  selector: 'app-formation-detail-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page">
      <a routerLink="/formations">← Retour aux formations</a>
      @if (formation) {
        <h1>{{ formation.titre }}</h1>
        <p>Catégorie : <strong>{{ formation.categorie }}</strong></p>
      } @else {
        <p>Formation introuvable.</p>
      }
    </section>
  `,
  styles: [`.page { padding: 2rem; }`]
})
export class FormationDetailPageComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly service = inject(FormationService);

  readonly formation = this.service.getById(Number(this.route.snapshot.paramMap.get('id')));
}
