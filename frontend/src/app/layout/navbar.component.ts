// SHARED FILE - Students must not edit.
import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../core/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    @if (auth.isLoggedIn()) {
      <header class="topbar">
        <div class="topbar-left">
          <span class="brand">Hiring Portal</span>
          <nav class="nav-links">
            @if (auth.userRole() === 'applicant') {
              <a routerLink="/applicant" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
                My Application
              </a>
            }
            @if (auth.userRole() === 'hr') {
              <a routerLink="/hr" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
                Applicants
              </a>
              <a routerLink="/hr/resume-parsing" routerLinkActive="active">Resume Parsing</a>
              <a routerLink="/hr/skill-matching" routerLinkActive="active">Skill Matching</a>
              <a routerLink="/hr/status-tracker" routerLinkActive="active">Status Tracker</a>
              <a routerLink="/hr/interviews" routerLinkActive="active">Interviews</a>
              <a routerLink="/hr/search-export" routerLinkActive="active">Search &amp; Export</a>
              <a routerLink="/hr/bulk-import" routerLinkActive="active">Bulk Import</a>
            }
          </nav>
        </div>

        <div class="topbar-right">
          <span class="user-info">
            {{ auth.userName() }}
            <span class="role-badge">{{ auth.userRole()?.toUpperCase() }}</span>
          </span>
          <button type="button" class="btn-logout" (click)="auth.logout()">Logout</button>
        </div>
      </header>
    }
  `,
  styles: [
    `
      .topbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 16px;
        padding: 12px 24px;
        background: #1e293b;
        color: #f8fafc;
        flex-wrap: wrap;
      }
      .topbar-left {
        display: flex;
        align-items: center;
        gap: 20px;
        flex-wrap: wrap;
      }
      .brand {
        font-size: 1.1rem;
        font-weight: 700;
        letter-spacing: 0.3px;
        color: #ffffff;
      }
      .nav-links {
        display: flex;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
      }
      .nav-links a {
        color: #cbd5e1;
        text-decoration: none;
        padding: 6px 10px;
        border-radius: 6px;
        font-size: 0.9rem;
        transition: background 0.15s ease, color 0.15s ease;
      }
      .nav-links a:hover {
        background: #334155;
        color: #ffffff;
      }
      .nav-links a.active {
        background: #2563eb;
        color: #ffffff;
      }
      .topbar-right {
        display: flex;
        align-items: center;
        gap: 14px;
      }
      .user-info {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 0.9rem;
      }
      .role-badge {
        background: #334155;
        color: #93c5fd;
        padding: 2px 8px;
        border-radius: 999px;
        font-size: 0.75rem;
        font-weight: 600;
      }
      .btn-logout {
        background: #ef4444;
        color: #ffffff;
        border: none;
        padding: 7px 14px;
        border-radius: 6px;
        font-size: 0.85rem;
        font-weight: 600;
        cursor: pointer;
      }
      .btn-logout:hover {
        background: #dc2626;
      }
    `,
  ],
})
export class NavbarComponent {
  readonly auth = inject(AuthService);
}
