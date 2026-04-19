import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '@saas/api-interfaces';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private http = inject(HttpClient);

  findAll() {
    return this.http.get<Product[]>('/api/products');
  }

  findOne(id: string) {
    return this.http.get<Product>(`/api/products/${id}`);
  }
}
