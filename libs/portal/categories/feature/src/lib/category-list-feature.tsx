'use client';

import { useEffect, useState } from 'react';
import { categoryApi } from '@saas/portal-categories-data-access';
import { Category } from '@saas/api-interfaces';

export const CategoryListFeature = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    categoryApi.findAll().then(setCategories).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="p-8">Loading categories...</div>;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Categories</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {categories.map(category => (
          <div key={category.id} className="bg-white p-4 rounded shadow-sm border border-gray-100 flex items-center justify-center h-24 hover:border-indigo-500 cursor-pointer">
            <span className="font-medium text-gray-800">{category.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
