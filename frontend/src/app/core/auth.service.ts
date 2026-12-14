// SHARED FILE - Students must not edit.
import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

export interface LoginResponse {
  token: string;
  role: 'hr' | 'applicant';
  name: string;
}

export interface UserProfile {
  id: number;
  name: string;
  email: string;
  role: 'hr' | 'applicant';
}

export interface ApplicantRecord {
  id: number;
  user_id: number | null;
  name: string;
  email: string;
  phone: string;
  college: string;
  degree: string;
  passout_year: number;
  skills: string;
  resume_path: string | null;
  status: string;
  created_at: string;
}

const TOKEN_KEY = 'hp_token';
const ROLE_KEY = 'hp_role';
const NAME_KEY = 'hp_name';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly apiUrl = 'http://localhost:8000';

  readonly isLoggedIn = signal<boolean>(!!localStorage.getItem(TOKEN_KEY));
  readonly userRole = signal<string | null>(localStorage.getItem(ROLE_KEY));
  readonly userName = signal<string | null>(localStorage.getItem(NAME_KEY));

  constructor(
    private readonly http: HttpClient,
    private readonly router: Router,
  ) {}

  register(name: string, email: string, password: string): Observable<UserProfile> {
    return this.http.post<UserProfile>(`${this.apiUrl}/auth/register`, {
      name,
      email,
      password,
    });
  }

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.apiUrl}/auth/login`, { email, password })
      .pipe(
        tap((res) => {
          localStorage.setItem(TOKEN_KEY, res.token);
          localStorage.setItem(ROLE_KEY, res.role);
          localStorage.setItem(NAME_KEY, res.name);
          this.isLoggedIn.set(true);
          this.userRole.set(res.role);
          this.userName.set(res.name);
        }),
      );
  }

  getMe(): Observable<UserProfile> {
    return this.http.get<UserProfile>(`${this.apiUrl}/auth/me`);
  }

  clearSession(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ROLE_KEY);
    localStorage.removeItem(NAME_KEY);
    this.isLoggedIn.set(false);
    this.userRole.set(null);
    this.userName.set(null);
  }

  logout(): void {
    this.clearSession();
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  getRole(): string | null {
    return localStorage.getItem(ROLE_KEY);
  }

  getName(): string | null {
    return localStorage.getItem(NAME_KEY);
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }
}
