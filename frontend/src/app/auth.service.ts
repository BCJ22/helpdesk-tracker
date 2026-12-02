import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { tap } from 'rxjs';

export type Role = 'USER' | 'TECHNICIAN' | 'ADMIN';

export interface AuthResponse {
  token: string;
  username: string;
  role: Role;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly baseUrl = 'http://localhost:8080/api/auth';

  private readonly state = signal<AuthResponse | null>(this.loadFromStorage());

  readonly currentUser = this.state.asReadonly();
  readonly isLoggedIn = computed(() => this.state() !== null);
  readonly isAdmin = computed(() => this.state()?.role === 'ADMIN');

  login(username: string, password: string) {
    return this.http
      .post<AuthResponse>(`${this.baseUrl}/login`, { username, password })
      .pipe(tap((res) => this.saveSession(res)));
  }

  register(username: string, password: string) {
    return this.http
      .post<AuthResponse>(`${this.baseUrl}/register`, { username, password })
      .pipe(tap((res) => this.saveSession(res)));
  }

  logout(): void {
    localStorage.removeItem('auth');
    this.state.set(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return this.state()?.token ?? null;
  }

  private saveSession(res: AuthResponse): void {
    localStorage.setItem('auth', JSON.stringify(res));
    this.state.set(res);
  }

  private loadFromStorage(): AuthResponse | null {
    const raw = localStorage.getItem('auth');
    return raw ? (JSON.parse(raw) as AuthResponse) : null;
  }
}