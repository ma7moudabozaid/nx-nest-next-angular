import { Injectable, signal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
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
  currentUser = signal<User | null>(null);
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
      }),
    );
  }

  register(dto: RegisterDto) {
    return this.http.post<AuthResponse>('/api/auth/register', dto).pipe(
      tap((res) => {
        this.accessToken.set(res.accessToken);
        this.currentUser.set(res.user);
        localStorage.setItem('token', res.accessToken);
      }),
    );
  }

  getMe() {
    return this.http
      .get<User>('/api/auth/me')
      .pipe(tap((user) => this.currentUser.set(user)));
  }

  logout() {
    this.accessToken.set(null);
    this.currentUser.set(null);
    localStorage.removeItem('token');
  }
}
