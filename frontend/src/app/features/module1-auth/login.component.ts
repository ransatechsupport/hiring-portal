import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="auth-wrapper">
      <div class="card auth-card">
        <h1>Sign In</h1>
        <p class="subtitle">Hiring Portal &mdash; Applicant &amp; HR Login</p>

        @if (errorMessage()) {
          <div class="alert alert-error">{{ errorMessage() }}</div>
        }

        <form (ngSubmit)="onSubmit()" #loginForm="ngForm" novalidate>
          <div class="form-group">
            <label for="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              [(ngModel)]="email"
              required
              email
              placeholder="you@example.com"
            />
          </div>

          <div class="form-group">
            <label for="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              [(ngModel)]="password"
              required
              placeholder="Enter your password"
            />
          </div>

          <button type="submit" class="btn-primary full-width" [disabled]="loading()">
            {{ loading() ? 'Signing in...' : 'Login' }}
          </button>
        </form>

        <p class="auth-footer">
          New applicant? <a routerLink="/register">Create an account</a>
        </p>
      </div>
    </div>
  `,
  styles: [
    `
      .auth-wrapper {
        min-height: 80vh;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
      }
      .auth-card {
        width: 100%;
        max-width: 420px;
      }
      h1 {
        margin: 0 0 6px;
        font-size: 1.5rem;
      }
      .subtitle {
        margin: 0 0 20px;
        color: #64748b;
        font-size: 0.92rem;
      }
      .full-width {
        width: 100%;
        margin-top: 8px;
      }
      .auth-footer {
        margin: 18px 0 0;
        text-align: center;
        font-size: 0.9rem;
        color: #475569;
      }
      .auth-footer a {
        color: #2563eb;
        font-weight: 600;
        text-decoration: none;
      }
      .auth-footer a:hover {
        text-decoration: underline;
      }
    `,
  ],
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  email = '';
  password = '';
  readonly loading = signal(false);
  readonly errorMessage = signal('');

  onSubmit(): void {
    this.errorMessage.set('');

    if (!this.email.trim() || !this.password) {
      this.errorMessage.set('Please enter both email and password.');
      return;
    }

    this.loading.set(true);
    this.auth.login(this.email.trim(), this.password).subscribe({
      next: (res) => {
        this.loading.set(false);
        this.router.navigate([res.role === 'hr' ? '/hr' : '/applicant']);
      },
      error: (err) => {
        this.loading.set(false);
        const detail = err?.error?.detail;
        this.errorMessage.set(
          typeof detail === 'string' ? detail : 'Invalid email or password',
        );
      },
    });
  }
}
