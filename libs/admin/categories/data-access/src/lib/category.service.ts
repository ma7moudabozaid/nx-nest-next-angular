import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Category } from '@saas/api-interfaces';

@Injectable({ providedIn: 'root' })
export class CategoryService {
  private http = inject(HttpClient);

  findAll() {
    return this.http.get<Category[]>('/api/categories');
  }

  findOne(id: string) {
    return this.http.get<Category>(`/api/categories/${id}`);
  }
}
