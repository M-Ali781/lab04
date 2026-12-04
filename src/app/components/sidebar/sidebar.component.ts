import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <aside class="sidebar">
      <nav>
        <ul>
          <li><a routerLink="/dashboard" routerLinkActive="active">Dashboard</a></li>
          <li><a routerLink="/students" routerLinkActive="active">Étudiants</a></li>
          <li><a routerLink="/formations" routerLinkActive="active">Formations</a></li>
          <li><a routerLink="/students/new" routerLinkActive="active">Ajouter un étudiant</a></li>
          @if (auth.isAdmin()) {
            <li><a routerLink="/admin" routerLinkActive="active">Administration</a></li>
          }
        </ul>
      </nav>
      <p class="hint">EduManager · {{ year }}</p>
    </aside>
  `,
  styles: [`
    .sidebar {
      width: 220px;
      background-color: #f5f5f5;
      padding: 1rem;
      height: 100%;
      box-sizing: border-box;
      border-right: 1px solid #ddd;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }
    ul { list-style: none; padding: 0; margin: 0; }
    li { margin-bottom: 6px; }
    a { display: block; padding: 0.5rem 0.75rem; border-radius: 6px; color: #333; text-decoration: none; }
    a:hover { background: #e3e7ff; }
    a.active { background: #3f51b5; color: white; }
    .hint { font-size: 0.75rem; color: #888; }
  `]
})
export class SidebarComponent {
  readonly year = new Date().getFullYear();

  constructor(public auth: AuthService) {}
}
