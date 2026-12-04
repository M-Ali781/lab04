import { Injectable, computed, signal } from '@angular/core';

export interface User {
  username: string;
  role: 'ADMIN' | 'USER';
}

const USERS: Record<string, { password: string; role: 'ADMIN' | 'USER' }> = {
  admin: { password: 'admin123', role: 'ADMIN' },
  user: { password: 'user123', role: 'USER' }
};

const TOKEN_KEY = 'edumanager_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly currentUser = signal<User | null>(this.readStoredUser());

  readonly user = this.currentUser.asReadonly();
  readonly isAuthenticated = computed(() => this.currentUser() !== null);
  readonly isAdmin = computed(() => this.currentUser()?.role === 'ADMIN');

  login(username: string, password: string): boolean {
    const entry = USERS[username.trim().toLowerCase()];
    if (!entry || entry.password !== password) {
      return false;
    }
    const user: User = { username, role: entry.role };
    this.currentUser.set(user);
    localStorage.setItem(TOKEN_KEY, btoa(JSON.stringify(user)));
    return true;
  }

  logout(): void {
    this.currentUser.set(null);
    localStorage.removeItem(TOKEN_KEY);
  }

  hasRole(role: 'ADMIN' | 'USER'): boolean {
    return this.currentUser()?.role === role;
  }

  private readStoredUser(): User | null {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) return null;
    try {
      return JSON.parse(atob(token)) as User;
    } catch {
      return null;
    }
  }
}
