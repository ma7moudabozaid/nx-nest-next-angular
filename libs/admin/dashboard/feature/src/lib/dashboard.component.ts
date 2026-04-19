import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="dashboard">
      <h1>Dashboard</h1>
      <div class="stats-grid">
        <div class="stat-card">
          <h3>Users</h3>
          <p class="stat-value">1,234</p>
        </div>
        <div class="stat-card">
          <h3>Products</h3>
          <p class="stat-value">56</p>
        </div>
        <div class="stat-card">
          <h3>Sales</h3>
          <p class="stat-value">$12,450</p>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .dashboard {
        animation: fadeIn 0.5s ease-in;
      }
      .stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 1.5rem;
        margin-top: 2rem;
      }
      .stat-card {
        background: white;
        padding: 1.5rem;
        border-radius: 12px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
        transition: transform 0.3s;
      }
      .stat-card:hover {
        transform: translateY(-5px);
      }
      .stat-value {
        font-size: 2rem;
        font-weight: bold;
        color: #3a7bd5;
        margin: 0.5rem 0;
      }
      @keyframes fadeIn {
        from {
          opacity: 0;
          transform: translateY(10px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `,
  ],
})
export class DashboardComponent {}
