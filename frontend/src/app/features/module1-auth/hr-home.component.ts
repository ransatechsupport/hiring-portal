import { Component, OnInit, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ApplicantRecord, AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-hr-home',
  standalone: true,
  template: `
    <div class="page-container">
      <div class="page-header">
        <h1>HR Applicants Overview</h1>
        <p class="subtitle">
          All candidates in the portal ({{ applicants().length }} total).
        </p>
      </div>

      <div class="card">
        @if (loading()) {
          <p class="muted">Loading applicants...</p>
        } @else if (errorMessage()) {
          <div class="alert alert-error">{{ errorMessage() }}</div>
        } @else if (applicants().length === 0) {
          <p class="muted">No applicants found yet.</p>
        } @else {
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>College</th>
                  <th>Degree</th>
                  <th>Passout Year</th>
                  <th>Skills</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                @for (item of applicants(); track item.id) {
                  <tr>
                    <td>{{ item.id }}</td>
                    <td>{{ item.name }}</td>
                    <td>{{ item.email }}</td>
                    <td>{{ item.phone }}</td>
                    <td>{{ item.college }}</td>
                    <td>{{ item.degree }}</td>
                    <td>{{ item.passout_year }}</td>
                    <td>{{ item.skills }}</td>
                    <td>
                      <span class="status-pill">{{ item.status }}</span>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .table-wrap {
        overflow-x: auto;
      }
      table {
        width: 100%;
        border-collapse: collapse;
        font-size: 0.9rem;
      }
      th,
      td {
        text-align: left;
        padding: 10px 12px;
        border-bottom: 1px solid #e2e8f0;
        vertical-align: top;
      }
      th {
        background: #f8fafc;
        color: #475569;
        font-weight: 600;
        white-space: nowrap;
      }
      tbody tr:hover {
        background: #f8fafc;
      }
      .muted {
        color: #64748b;
      }
    `,
  ],
})
export class HrHomeComponent implements OnInit {
  private readonly http = inject(HttpClient);
  private readonly auth = inject(AuthService);

  readonly applicants = signal<ApplicantRecord[]>([]);
  readonly loading = signal(true);
  readonly errorMessage = signal('');

  ngOnInit(): void {
    this.http
      .get<ApplicantRecord[]>(`${this.auth.apiUrl}/auth/hr/applicants`)
      .subscribe({
        next: (rows) => {
          this.applicants.set(rows);
          this.loading.set(false);
        },
        error: () => {
          this.errorMessage.set('Failed to load applicants.');
          this.loading.set(false);
        },
      });
  }
}
