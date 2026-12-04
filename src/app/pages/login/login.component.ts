import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <section class="page">
      <h1>Connexion</h1>
      <form [formGroup]="form" (ngSubmit)="submit()">
        <label>Nom d'utilisateur <input formControlName="username" /></label>
        <label>Mot de passe <input type="password" formControlName="password" /></label>
        @if (loginFailed()) {
          <p class="error">Identifiants incorrects.</p>
        }
        <button type="submit" [disabled]="form.invalid">Se connecter</button>
      </form>
      <p class="hint">Comptes de démonstration : admin / admin123 (ADMIN), user / user123 (USER).</p>
    </section>
  `,
  styles: [`
    .page { padding: 2rem; max-width: 420px; }
    form { display: flex; flex-direction: column; gap: 0.8rem; background: white; padding: 1.5rem; border-radius: 10px; border: 1px solid #e0e0e0; }
    label { display: flex; flex-direction: column; gap: 0.3rem; font-weight: 600; }
    input { padding: 0.5rem; border: 1px solid #ccc; border-radius: 6px; }
    button { background: #3f51b5; color: white; border: 0; padding: 0.6rem; border-radius: 6px; cursor: pointer; }
    button:disabled { opacity: 0.5; }
    .error { color: #c0392b; margin: 0; }
    .hint { color: #777; font-size: 0.8rem; }
  `]
})
export class LoginPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required]
  });

  readonly loginFailed = signal(false);

  submit(): void {
    this.loginFailed.set(false);
    const { username, password } = this.form.getRawValue();
    if (this.auth.login(username, password)) {
      this.router.navigate(['/dashboard']);
    } else {
      this.loginFailed.set(true);
    }
  }
}
