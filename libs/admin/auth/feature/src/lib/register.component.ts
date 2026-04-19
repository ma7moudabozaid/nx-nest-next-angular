import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '@saas/admin-auth-data-access';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-card">
        <div class="card-header">
          <h2>Create Account</h2>
          <p>Join us today and start your journey</p>
        </div>
        <form (submit)="onSubmit($event)">
          <div class="form-group">
            <label for="name">Full Name</label>
            <input
              id="name"
              name="name"
              [(ngModel)]="name"
              type="text"
              placeholder="John Doe"
              required
            />
          </div>
          <div class="form-group">
            <label for="email">Email Address</label>
            <input
              id="email"
              name="email"
              [(ngModel)]="email"
              type="email"
              placeholder="name@company.com"
              required
            />
          </div>
          <div class="form-group">
            <label for="password">Password</label>
            <input
              id="password"
              name="password"
              [(ngModel)]="password"
              type="password"
              placeholder="••••••••"
              required
            />
          </div>
          <button type="submit" [disabled]="loading" class="btn-primary">
            @if (loading) {
              Creating Account...
            } @else {
              Register
            }
          </button>
        </form>
        <div class="card-footer">
          <p>Already have an account? <a routerLink="/auth">Sign In</a></p>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .auth-page {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 100vh;
        background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
        font-family: 'Inter', sans-serif;
      }
      .auth-card {
        width: 100%;
        max-width: 400px;
        padding: 2.5rem;
        background: rgba(255, 255, 255, 0.05);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 16px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
        color: white;
      }
      .card-header {
        margin-bottom: 2rem;
        text-align: center;
      }
      .card-header h2 {
        margin: 0;
        font-size: 1.8rem;
        background: linear-gradient(45deg, #00d2ff, #3a7bd5);
        -webkit-background-clip: text;
        -webkit-fill-color: transparent;
      }
      .card-header p {
        color: #8892b0;
        font-size: 0.9rem;
        margin-top: 0.5rem;
      }
      .form-group {
        margin-bottom: 1.5rem;
        display: flex;
        flex-direction: column;
      }
      .form-group label {
        margin-bottom: 0.5rem;
        font-size: 0.85rem;
        color: #a0a0c0;
      }
      input {
        padding: 0.8rem;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 8px;
        color: white;
        transition: all 0.3s;
      }
      input:focus {
        outline: none;
        border-color: #00d2ff;
        background: rgba(255, 255, 255, 0.1);
      }
      .btn-primary {
        width: 100%;
        padding: 1rem;
        background: linear-gradient(45deg, #00d2ff, #3a7bd5);
        color: white;
        border: none;
        border-radius: 8px;
        font-weight: bold;
        cursor: pointer;
        transition:
          transform 0.2s,
          box-shadow 0.2s;
        margin-top: 1rem;
      }
      .btn-primary:hover:not(:disabled) {
        transform: translateY(-2px);
        box-shadow: 0 5px 15px rgba(0, 210, 255, 0.4);
      }
      .btn-primary:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .card-footer {
        margin-top: 2rem;
        text-align: center;
        font-size: 0.9rem;
        color: #8892b0;
      }
      .card-footer a {
        color: #00d2ff;
        text-decoration: none;
        font-weight: 500;
      }
      .card-footer a:hover {
        text-decoration: underline;
      }
    `,
  ],
})
export class RegisterComponent {
  auth = inject(AuthService);
  router = inject(Router);
  name = '';
  email = '';
  password = '';
  loading = false;

  onSubmit(e: Event) {
    e.preventDefault();
    this.loading = true;
    this.auth
      .register({ name: this.name, email: this.email, password: this.password })
      .subscribe({
        next: () => {
          this.loading = false;
          this.router.navigate(['/']);
        },
        error: (err) => {
          this.loading = false;
          console.error('Registration failed', err);
          alert('Registration failed');
        },
      });
  }
}
