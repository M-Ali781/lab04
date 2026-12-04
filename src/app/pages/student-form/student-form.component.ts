import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-form-page',
  standalone: true,
  imports: [ReactiveFormsModule],
  template: `
    <section class="page">
      <h1>Ajouter un étudiant</h1>
      <form [formGroup]="form" (ngSubmit)="submit()" class="form">
        <label>
          Prénom
          <input formControlName="firstName" />
          @if (form.controls.firstName.touched && form.controls.firstName.hasError('required')) {
            <span class="error">Prénom obligatoire.</span>
          }
        </label>

        <label>
          Nom
          <input formControlName="lastName" />
          @if (form.controls.lastName.touched && form.controls.lastName.hasError('required')) {
            <span class="error">Nom obligatoire.</span>
          }
        </label>

        <label>
          Email
          <input formControlName="email" type="email" />
          @if (form.controls.email.touched && form.controls.email.invalid) {
            <span class="error">Email valide requis.</span>
          }
        </label>

        <label>
          Note (/20)
          <input formControlName="grade" type="number" min="0" max="20" />
          @if (form.controls.grade.touched && form.controls.grade.invalid) {
            <span class="error">Note entre 0 et 20.</span>
          }
        </label>

        <div class="actions">
          <button type="submit" [disabled]="form.invalid">Enregistrer</button>
          <button type="button" class="secondary" (click)="form.reset({ grade: 10 })">Réinitialiser</button>
        </div>
      </form>
    </section>
  `,
  styles: [`
    .page { padding: 2rem; max-width: 560px; }
    .form { display: flex; flex-direction: column; gap: 1rem; background: white; padding: 1.5rem; border-radius: 10px; border: 1px solid #e0e0e0; }
    label { display: flex; flex-direction: column; gap: 0.3rem; font-weight: 600; color: #333; }
    input { padding: 0.5rem; border: 1px solid #ccc; border-radius: 6px; font-weight: normal; }
    .error { color: #c0392b; font-weight: normal; font-size: 0.8rem; }
    .actions { display: flex; gap: 0.75rem; }
    button { background: #3f51b5; color: white; border: 0; padding: 0.6rem 1.2rem; border-radius: 6px; cursor: pointer; }
    button:disabled { opacity: 0.5; cursor: not-allowed; }
    .secondary { background: #9e9e9e; }
  `]
})
export class StudentFormPageComponent {
  private readonly fb = inject(FormBuilder);
  private readonly service = inject(StudentService);
  private readonly router = inject(Router);

  readonly form = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    grade: [10, [Validators.required, Validators.min(0), Validators.max(20)]]
  });

  submit(): void {
    if (this.form.invalid) return;
    const value = this.form.getRawValue();
    this.service.addStudent({
      firstName: value.firstName,
      lastName: value.lastName,
      email: value.email,
      grade: Number(value.grade),
      active: true,
      enrollmentDate: new Date().toISOString().slice(0, 10)
    });
    this.router.navigate(['/students']);
  }
}
