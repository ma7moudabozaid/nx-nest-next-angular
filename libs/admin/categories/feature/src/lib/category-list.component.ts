import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryService } from '@saas/admin-categories-data-access';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="category-list">
      <h1>Categories</h1>
      <div class="category-grid">
        @for (category of categories$ | async; track category.id) {
          <div class="category-card">
            <h3>{{ category.name }}</h3>
          </div>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .category-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
        gap: 1rem;
        margin-top: 1.5rem;
      }
      .category-card {
        background: white;
        padding: 1rem;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        text-align: center;
      }
    `,
  ],
})
export class CategoryListComponent {
  private categoryService = inject(CategoryService);
  categories$ = this.categoryService.findAll();
}
