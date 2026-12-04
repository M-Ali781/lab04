import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found-page',
  standalone: true,
  imports: [RouterLink],
  template: `
    <section class="page">
      <h1>404</h1>
      <p>La page demandée n'existe pas.</p>
      <a routerLink="/dashboard">Retour au tableau de bord</a>
    </section>
  `,
  styles: [`
    .page { padding: 4rem 2rem; text-align: center; }
    h1 { font-size: 4rem; margin: 0; color: #1a237e; }
    a { color: #3f51b5; }
  `]
})
export class NotFoundPageComponent {}
