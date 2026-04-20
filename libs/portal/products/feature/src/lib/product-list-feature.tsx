'use client';

import { useEffect, useState } from 'react';
import { productApi } from '@saas/portal-products-data-access';
import { Product } from '@saas/api-interfaces';
import { Card, CardHeader, CardBody, CardFooter } from '@heroui/card';
import { Button } from '@heroui/button';
import { Spinner } from '@heroui/spinner';
import { useCartStore } from '@saas/portal-cart';

export const ProductListFeature = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const addToCart = useCartStore((state) => state.addToCart);

  useEffect(() => {
    productApi.findAll().then(setProducts).finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" label="Discovering products..." color="primary" />
      </div>
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Featured Products</h1>
          <p className="text-gray-500 mt-2">Explore our handpicked collection for you.</p>
        </div>
        <Button color="primary" variant="flat" size="lg">
          Filter
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((product) => (
          <Card key={product.id} shadow="sm" isPressable onPress={() => console.log('item pressed')}>
            <CardBody className="p-0 overflow-visible">
              <img
                alt={product.name}
                className="w-full object-cover h-[240px] rounded-lg shadow-sm"
                src={product.imageUrl || 'https://heroui.com/images/hero-card-complete.jpeg'}
              />
            </CardBody>
            <CardFooter className="flex flex-col items-start gap-2 p-4">
              <div className="flex justify-between w-full">
                <b className="text-lg">{product.name}</b>
                <p className="text-default-500 font-bold">${product.price}</p>
              </div>
              <p className="text-sm text-default-400 line-clamp-2">
                {product.description || 'No description available for this product.'}
              </p>
              <Button 
                fullWidth 
                color="primary" 
                className="mt-2 font-semibold"
                onPress={() => addToCart(product)}
              >
                Add to Cart
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
};
