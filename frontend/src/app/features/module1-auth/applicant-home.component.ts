import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { ApplicantRecord, AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-applicant-home',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>Applicant Portal</h1>
        <p class="subtitle">Submit or update your job application details.</p>
      </div>

      <div class="grid-two">
        <div class="card">
          <h2>{{ savedApplication() ? 'Update Application' : 'Application Form' }}</h2>

          @if (errorMessage()) {
            <div class="alert alert-error">{{ errorMessage() }}</div>
          }
          @if (successMessage()) {
            <div class="alert alert-success">{{ successMessage() }}</div>
          }

          <form (ngSubmit)="onSubmit()" novalidate>
            <div class="form-group">
              <label for="appName">Full Name</label>
              <input id="appName" name="name" type="text" [(ngModel)]="name" required />
            </div>

            <div class="form-group">
              <label for="phone">Phone (10 digits)</label>
              <input
                id="phone"
                name="phone"
                type="text"
                [(ngModel)]="phone"
                maxlength="10"
                placeholder="9000000001"
                required
              />
            </div>

            <div class="form-group">
              <label for="college">College</label>
              <input
                id="college"
                name="college"
                type="text"
                [(ngModel)]="college"
                placeholder="Sample Engineering College"
                required
              />
            </div>

            <div class="form-row">
              <div class="form-group">
                <label for="degree">Degree</label>
                <input
                  id="degree"
                  name="degree"
                  type="text"
                  [(ngModel)]="degree"
                  placeholder="B.Tech CSE"
                  required
                />
              </div>

              <div class="form-group">
                <label for="passoutYear">Passout Year (4 digits)</label>
                <input
                  id="passoutYear"
                  name="passout_year"
                  type="number"
                  [(ngModel)]="passoutYear"
                  placeholder="2026"
                  required
                />
              </div>
            </div>

            <div class="form-group">
              <label for="skills">Skills (comma-separated)</label>
              <input
                id="skills"
                name="skills"
                type="text"
                [(ngModel)]="skills"
                placeholder="Python, SQL, Angular"
              />
            </div>

            <button type="submit" class="btn-primary" [disabled]="saving()">
              {{
                saving()
                  ? 'Saving...'
                  : savedApplication()
                    ? 'Update Application'
                    : 'Submit Application'
              }}
            </button>
          </form>
        </div>

        <div class="card">
          <h2>My Saved Application</h2>
          @if (loading()) {
            <p class="muted">Loading your application...</p>
          } @else if (savedApplication(); as app) {
            <div class="summary-list">
              <div class="summary-item">
                <span class="label">Status</span>
                <span class="status-pill">{{ app.status }}</span>
              </div>
              <div class="summary-item">
                <span class="label">Name</span>
                <span>{{ app.name }}</span>
              </div>
              <div class="summary-item">
                <span class="label">Email</span>
                <span>{{ app.email }}</span>
              </div>
              <div class="summary-item">
                <span class="label">Phone</span>
                <span>{{ app.phone }}</span>
              </div>
              <div class="summary-item">
                <span class="label">College</span>
                <span>{{ app.college }}</span>
              </div>
              <div class="summary-item">
                <span class="label">Degree</span>
                <span>{{ app.degree }}</span>
              </div>
              <div class="summary-item">
                <span class="label">Passout Year</span>
                <span>{{ app.passout_year }}</span>
              </div>
              <div class="summary-item">
                <span class="label">Skills</span>
                <span>{{ app.skills || 'Not specified' }}</span>
              </div>
            </div>
          } @else {
            <p class="muted">
              You have not submitted an application yet. Fill out the form on the left to apply.
            </p>
          }
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .grid-two {
        display: grid;
        grid-template-columns: 1.2fr 1fr;
        gap: 24px;
        align-items: start;
      }
      @media (max-width: 820px) {
        .grid-two {
          grid-template-columns: 1fr;
        }
      }
      .form-row {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }
      h2 {
        margin: 0 0 16px;
        font-size: 1.15rem;
      }
      .summary-list {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }
      .summary-item {
        display: flex;
        justify-content: space-between;
        gap: 12px;
        padding-bottom: 8px;
        border-bottom: 1px solid #e2e8f0;
        font-size: 0.93rem;
      }
      .summary-item .label {
        color: #64748b;
        font-weight: 600;
      }
      .muted {
        color: #64748b;
        font-size: 0.95rem;
      }
    `,
  ],
})
export class ApplicantHomeComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);

  name = this.auth.getName() ?? '';
  phone = '';
  college = '';
  degree = '';
  passoutYear: number | null = 2026;
  skills = '';

  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly errorMessage = signal('');
  readonly successMessage = signal('');
  readonly savedApplication = signal<ApplicantRecord | null>(null);

  ngOnInit(): void {
    this.http
      .get<ApplicantRecord | null>(`${this.auth.apiUrl}/auth/my-application`)
      .subscribe({
        next: (app) => {
          this.loading.set(false);
          if (app) {
            this.savedApplication.set(app);
            this.name = app.name;
            this.phone = app.phone;
            this.college = app.college;
            this.degree = app.degree;
            this.passoutYear = app.passout_year;
            this.skills = app.skills;
          }
        },
        error: () => {
          this.loading.set(false);
        },
      });
  }

  onSubmit(): void {
    this.errorMessage.set('');
    this.successMessage.set('');

    if (!this.name.trim() || !this.college.trim() || !this.degree.trim()) {
      this.errorMessage.set('Name, college, and degree are required.');
      return;
    }

    if (!/^\d{10}$/.test(this.phone.trim())) {
      this.errorMessage.set('Phone number must be exactly 10 digits.');
      return;
    }

    const year = Number(this.passoutYear);
    if (!Number.isInteger(year) || year < 1000 || year > 9999) {
      this.errorMessage.set('Passout year must be a 4-digit number.');
      return;
    }

    this.saving.set(true);
    this.http
      .post<ApplicantRecord>(`${this.auth.apiUrl}/auth/apply`, {
        name: this.name.trim(),
        phone: this.phone.trim(),
        college: this.college.trim(),
        degree: this.degree.trim(),
        passout_year: year,
        skills: this.skills.trim(),
      })
      .subscribe({
        next: (app) => {
          this.saving.set(false);
          this.savedApplication.set(app);
          this.successMessage.set('Application saved successfully!');
        },
        error: (err) => {
          this.saving.set(false);
          const detail = err?.error?.detail;
          if (Array.isArray(detail) && detail.length > 0) {
            this.errorMessage.set(detail[0]?.msg || 'Invalid form values.');
          } else {
            this.errorMessage.set(
              typeof detail === 'string' ? detail : 'Could not save application.',
            );
          }
        },
      });
  }
}
