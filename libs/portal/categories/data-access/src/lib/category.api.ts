import { Category } from '@saas/api-interfaces';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export const categoryApi = {
  async findAll(): Promise<Category[]> {
    const res = await fetch(`${API_URL}/categories`);
    if (!res.ok) throw new Error('Failed to fetch categories');
    return res.json();
  },

  async findOne(id: string): Promise<Category> {
    const res = await fetch(`${API_URL}/categories/${id}`);
    if (!res.ok) throw new Error('Failed to fetch category');
    return res.json();
  },
};
