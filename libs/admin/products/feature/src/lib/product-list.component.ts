import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '@saas/admin-products-data-access';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="product-list">
      <h1>Products</h1>
      <div class="product-grid">
        @for (product of products$ | async; track product.id) {
          <div class="product-card">
            <h3>{{ product.name }}</h3>
            <p>{{ product.description }}</p>
            <span class="price">{{ product.price | currency }}</span>
          </div>
        }
      </div>
    </div>
  `,
  styles: [
    `
      .product-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 1rem;
        margin-top: 1.5rem;
      }
      .product-card {
        background: white;
        padding: 1rem;
        border-radius: 8px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
      }
      .price {
        font-weight: bold;
        color: #2ecc71;
      }
    `,
  ],
})
export class ProductListComponent {
  private productService = inject(ProductService);
  products$ = this.productService.findAll();
}
