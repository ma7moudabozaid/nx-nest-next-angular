import { Injectable, signal, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { tap } from 'rxjs/operators';
import {
  AuthResponse,
  LoginDto,
  RegisterDto,
  User,
} from '@saas/api-interfaces';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  currentUser = signal<User | null>(JSON.parse(localStorage.getItem('user') || 'null'));
  accessToken = signal<string | null>(localStorage.getItem('token'));

  constructor() {
    const token = localStorage.getItem('token');
    if (token) {
      this.getMe().subscribe();
    }
  }

  login(dto: LoginDto) {
    return this.http.post<AuthResponse>('/api/auth/login', dto).pipe(
      tap((res) => {
        this.accessToken.set(res.accessToken);
        this.currentUser.set(res.user);
        localStorage.setItem('token', res.accessToken);
        localStorage.setItem('user', JSON.stringify(res.user));
      }),
    );
  }

  register(dto: RegisterDto) {
    return this.http.post<AuthResponse>('/api/auth/register', dto).pipe(
      tap((res) => {
        this.accessToken.set(res.accessToken);
        this.currentUser.set(res.user);
        localStorage.setItem('token', res.accessToken);
        localStorage.setItem('user', JSON.stringify(res.user));
      }),
    );
  }

  getMe() {
    return this.http
      .get<User>('/api/auth/me')
      .pipe(
        tap({
          next: (user) => {
            this.currentUser.set(user);
            localStorage.setItem('user', JSON.stringify(user));
          },
          error: (err: HttpErrorResponse) => {
            if (err.status === 401) {
              this.logout();
            }
          }
        })
      );
  }

  logout() {
    this.accessToken.set(null);
    this.currentUser.set(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
}
