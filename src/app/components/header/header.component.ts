import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="app-header">
      <div class="brand">
        <a routerLink="/dashboard">🎓 EduManager</a>
        <span class="subtitle">Gestion des Étudiants</span>
      </div>
      <nav class="quick-nav">
        <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
        <a routerLink="/students" routerLinkActive="active">Étudiants</a>
        <a routerLink="/formations" routerLinkActive="active">Formations</a>
      </nav>
      <div class="user-zone">
        @if (auth.isAuthenticated()) {
          <span class="user">👤 {{ auth.user()?.username }} ({{ auth.user()?.role }})</span>
          <button type="button" (click)="logout()">Déconnexion</button>
        } @else {
          <a routerLink="/login" class="login-link">Connexion</a>
        }
      </div>
    </header>
  `,
  styles: [`
    .app-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      background-color: #1a237e;
      color: white;
      padding: 1rem 2rem;
    }
    .brand { display: flex; flex-direction: column; }
    .brand a { color: white; font-size: 1.3rem; font-weight: bold; text-decoration: none; }
    .subtitle { font-size: 0.8rem; opacity: 0.8; }
    .quick-nav { display: flex; gap: 1rem; }
    .quick-nav a { color: #cfd4ff; text-decoration: none; padding: 0.25rem 0.5rem; border-radius: 4px; }
    .quick-nav a.active, .quick-nav a:hover { background-color: #3f51b5; color: white; }
    .user-zone { display: flex; align-items: center; gap: 0.75rem; font-size: 0.85rem; }
    .login-link { color: #cfd4ff; text-decoration: none; }
    button { background: #3f51b5; color: white; border: 0; border-radius: 4px; padding: 0.35rem 0.8rem; cursor: pointer; }
    button:hover { background: #5c6bc0; }
  `]
})
export class HeaderComponent {
  constructor(public auth: AuthService) {}

  logout(): void {
    this.auth.logout();
  }
}
