'use client';

import { useCartStore } from '@saas/portal-cart';
import { Button } from '@heroui/button';
import { Card, CardBody } from '@heroui/card';
import { Divider } from '@heroui/divider';
import { Image } from '@heroui/image';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, getTotals, clearCart } = useCartStore();
  const [hydrated, setHydrated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setHydrated(true);
  }, []);

  if (!hydrated) {
    return <div className="p-8 mt-10">Loading Cart...</div>;
  }

  const { totalItems, totalPrice } = getTotals();

  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-24 h-24 text-gray-300 mb-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
        </svg>
        <h2 className="text-2xl font-bold text-gray-700">Your Cart is Empty</h2>
        <p className="text-gray-500 mt-2">Looks like you haven't added anything to your cart.</p>
        <Button color="primary" className="mt-8 font-semibold" onPress={() => router.push('/products')}>
          Start Shopping
        </Button>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 max-w-6xl mx-auto animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">Shopping Cart</h1>
        <p className="text-lg font-medium text-gray-500">{totalItems} {totalItems === 1 ? 'Item' : 'Items'}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items List */}
        <div className="lg:col-span-2 space-y-4">
          {items.map((item) => (
            <Card key={item.product.id} className="shadow-sm border border-gray-100 overflow-visible">
              <CardBody className="p-4 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <Image
                  src={item.product.imageUrl || 'https://heroui.com/images/hero-card-complete.jpeg'}
                  alt={item.product.name}
                  className="w-full sm:w-32 h-32 object-cover rounded-lg shadow-sm"
                />
                <div className="flex-grow flex flex-col gap-2 w-full">
                  <div className="flex justify-between items-start w-full">
                    <h3 className="text-lg font-bold text-gray-800">{item.product.name}</h3>
                    <p className="text-lg font-black text-primary">${item.product.price.toFixed(2)}</p>
                  </div>
                  <p className="text-sm text-gray-500 line-clamp-2">{item.product.description || 'No description available.'}</p>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-gray-200 rounded-lg">
                      <Button 
                        isIconOnly 
                        variant="light" 
                        size="sm" 
                        className="text-gray-600 rounded-none rounded-l-lg hover:bg-gray-100"
                        onPress={() => updateQuantity(item.product.id, item.quantity - 1)}
                      >
                        -
                      </Button>
                      <span className="w-10 text-center font-semibold text-gray-800">{item.quantity}</span>
                      <Button 
                        isIconOnly 
                        variant="light" 
                        size="sm" 
                        className="text-gray-600 rounded-none rounded-r-lg hover:bg-gray-100"
                        onPress={() => updateQuantity(item.product.id, item.quantity + 1)}
                      >
                        +
                      </Button>
                    </div>
                    <Button 
                      variant="flat" 
                      color="danger" 
                      size="sm" 
                      className="font-medium"
                      onPress={() => removeFromCart(item.product.id)}
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
          
          <div className="flex justify-end mt-6">
            <Button variant="light" color="danger" onPress={clearCart}>
              Empty Cart
            </Button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24 shadow-md border-none bg-gradient-to-b from-gray-50 to-white">
            <CardBody className="p-6">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>
              
              <div className="space-y-4">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping limit</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Tax (estimated at checkout)</span>
                  <span className="font-medium">$0.00</span>
                </div>
                
                <Divider className="my-4" />
                
                <div className="flex justify-between text-lg items-center">
                  <span className="font-black text-gray-900">Total</span>
                  <span className="font-black text-primary text-2xl">${totalPrice.toFixed(2)}</span>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <Button 
                  color="primary" 
                  size="lg" 
                  className="w-full font-bold shadow-lg shadow-primary/30"
                  onPress={() => router.push('/checkout')}
                >
                  Proceed to Checkout
                </Button>
                <Button 
                  variant="bordered" 
                  size="lg" 
                  className="w-full font-semibold"
                  onPress={() => router.push('/products')}
                >
                  Continue Shopping
                </Button>
              </div>
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  );
}
