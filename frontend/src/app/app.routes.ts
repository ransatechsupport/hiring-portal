// SHARED FILE - Students must not edit. All module routes are already wired here.
import { Routes } from '@angular/router';
import { authGuard } from './core/auth.guard';
import { roleGuard } from './core/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },

  // Module 1: Auth & Base Views
  {
    path: 'login',
    loadComponent: () =>
      import('./features/module1-auth/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/module1-auth/register.component').then((m) => m.RegisterComponent),
  },
  {
    path: 'applicant',
    canActivate: [authGuard, roleGuard],
    data: { role: 'applicant' },
    loadComponent: () =>
      import('./features/module1-auth/applicant-home.component').then(
        (m) => m.ApplicantHomeComponent,
      ),
  },
  {
    path: 'hr',
    canActivate: [authGuard, roleGuard],
    data: { role: 'hr' },
    loadComponent: () =>
      import('./features/module1-auth/hr-home.component').then((m) => m.HrHomeComponent),
  },

  // Module 2: Resume Parsing (HR only)
  {
    path: 'hr/resume-parsing',
    canActivate: [authGuard, roleGuard],
    data: { role: 'hr' },
    loadComponent: () =>
      import('./features/module2-resume-parsing/resume-parsing.component').then(
        (m) => m.ResumeParsingComponent,
      ),
  },

  // Module 3: Skill Matching & HR Dashboard (HR only)
  {
    path: 'hr/skill-matching',
    canActivate: [authGuard, roleGuard],
    data: { role: 'hr' },
    loadComponent: () =>
      import('./features/module3-skill-matching/skill-matching.component').then(
        (m) => m.SkillMatchingComponent,
      ),
  },

  // Module 4: Status Tracker (HR only)
  {
    path: 'hr/status-tracker',
    canActivate: [authGuard, roleGuard],
    data: { role: 'hr' },
    loadComponent: () =>
      import('./features/module4-status-tracker/status-tracker.component').then(
        (m) => m.StatusTrackerComponent,
      ),
  },

  // Module 5: Interviews (HR only)
  {
    path: 'hr/interviews',
    canActivate: [authGuard, roleGuard],
    data: { role: 'hr' },
    loadComponent: () =>
      import('./features/module5-interviews/interviews.component').then(
        (m) => m.InterviewsComponent,
      ),
  },

  // Module 6: Search & Export (HR only)
  {
    path: 'hr/search-export',
    canActivate: [authGuard, roleGuard],
    data: { role: 'hr' },
    loadComponent: () =>
      import('./features/module6-search-export/search-export.component').then(
        (m) => m.SearchExportComponent,
      ),
  },

  // Module 7: Bulk Import (HR only)
  {
    path: 'hr/bulk-import',
    canActivate: [authGuard, roleGuard],
    data: { role: 'hr' },
    loadComponent: () =>
      import('./features/module7-bulk-import/bulk-import.component').then(
        (m) => m.BulkImportComponent,
      ),
  },

  { path: '**', redirectTo: 'login' },
];
