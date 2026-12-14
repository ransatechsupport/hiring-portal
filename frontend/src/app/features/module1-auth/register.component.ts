import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule, RouterLink],
  template: `
    <div class="auth-wrapper">
      <div class="card auth-card">
        <h1>Create Applicant Account</h1>
        <p class="subtitle">Register to submit and track your job application</p>

        @if (errorMessage()) {
          <div class="alert alert-error">{{ errorMessage() }}</div>
        }
        @if (successMessage()) {
          <div class="alert alert-success">{{ successMessage() }}</div>
        }

        <form (ngSubmit)="onSubmit()" novalidate>
          <div class="form-group">
            <label for="name">Full Name</label>
            <input
              id="name"
              name="name"
              type="text"
              [(ngModel)]="name"
              required
              placeholder="Your full name"
            />
          </div>

          <div class="form-group">
            <label for="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              [(ngModel)]="email"
              required
              placeholder="you@example.com"
            />
          </div>

          <div class="form-group">
            <label for="password">Password (minimum 8 characters)</label>
            <input
              id="password"
              name="password"
              type="password"
              [(ngModel)]="password"
              required
              placeholder="At least 8 characters"
            />
          </div>

          <button type="submit" class="btn-primary full-width" [disabled]="loading()">
            {{ loading() ? 'Creating account...' : 'Register' }}
          </button>
        </form>

        <p class="auth-footer">
          Already have an account? <a routerLink="/login">Sign in</a>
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
export class RegisterComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  name = '';
  email = '';
  password = '';
  readonly loading = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');

  onSubmit(): void {
    this.errorMessage.set('');
    this.successMessage.set('');

    if (!this.name.trim()) {
      this.errorMessage.set('Full name is required.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.email.trim())) {
      this.errorMessage.set('Please enter a valid email address.');
      return;
    }

    if (this.password.length < 8) {
      this.errorMessage.set('Password must be at least 8 characters long.');
      return;
    }

    this.loading.set(true);
    this.auth.register(this.name.trim(), this.email.trim(), this.password).subscribe({
      next: () => {
        this.loading.set(false);
        this.successMessage.set('Account created! Redirecting to login...');
        setTimeout(() => this.router.navigate(['/login']), 1000);
      },
      error: (err) => {
        this.loading.set(false);
        const detail = err?.error?.detail;
        if (err?.status === 409) {
          this.errorMessage.set(
            typeof detail === 'string'
              ? detail
              : 'An account with this email already exists.',
          );
        } else if (Array.isArray(detail) && detail.length > 0) {
          this.errorMessage.set(detail[0]?.msg || 'Invalid registration details.');
        } else {
          this.errorMessage.set(
            typeof detail === 'string' ? detail : 'Registration failed. Please try again.',
          );
        }
      },
    });
  }
}
