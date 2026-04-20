'use client';

import { useEffect, useState } from 'react';
import { orderApi } from '@saas/portal-orders-data-access';
import { Order } from '@saas/api-interfaces';
import { Card, CardHeader, CardBody, CardFooter } from '@heroui/card';
import { Button } from '@heroui/button';
import { Spinner } from '@heroui/spinner';
import { Divider } from '@heroui/divider';
import { useRouter } from 'next/navigation';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    orderApi.getMyOrders()
      .then(setOrders)
      .catch((err) => setError('Failed to load orders. Please make sure you are logged in.'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner size="lg" label="Loading your orders..." color="primary" />
      </div>
    );
  }

  if (error) {
     return (
      <div className="flex flex-col items-center justify-center p-12 text-center">
        <h2 className="text-2xl font-bold text-danger-600 mb-4">Error loading orders</h2>
        <p className="text-gray-500 mb-6">{error}</p>
        <Button color="primary" onPress={() => router.push('/login')}>Go to Login</Button>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center">
        <h2 className="text-2xl font-bold text-gray-700 mb-4">No Orders Found</h2>
        <p className="text-gray-500 mb-6">You haven't placed any orders yet.</p>
        <Button color="primary" onPress={() => router.push('/products')}>Start Shopping</Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-8 animate-in fade-in duration-500">
      <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-8">My Orders</h1>
      
      <div className="space-y-6">
        {orders.map((order) => (
          <Card key={order.id} className="shadow-sm border border-gray-100">
            <CardHeader className="bg-gray-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 py-4 px-6">
              <div>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest">Order Number</p>
                <p className="text-lg font-bold text-gray-900">{order.orderNumber || order.id.slice(0, 8)}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest">Date Placed</p>
                <p className="text-lg font-medium text-gray-900">{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest">Total Amount</p>
                <p className="text-lg font-black text-primary">${order.total?.toFixed(2) || '0.00'}</p>
              </div>
              <div>
                <span className={`px-3 py-1 text-xs font-bold rounded-full uppercase tracking-widest ${
                  order.status === 'DELIVERED' ? 'bg-green-100 text-green-700' :
                  order.status === 'PENDING' ? 'bg-yellow-100 text-yellow-700' :
                  order.status === 'CANCELLED' ? 'bg-red-100 text-red-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {order.status}
                </span>
              </div>
            </CardHeader>
            <Divider />
            <CardBody className="p-6">
              <h3 className="font-bold text-gray-800 mb-4">Items Ordered</h3>
              <div className="space-y-4">
                {order.items?.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-sm border-b border-gray-50 pb-4 last:border-0 last:pb-0">
                    <div className="flex gap-4 items-center">
                      <div className="w-12 h-12 bg-gray-100 rounded-md flex items-center justify-center font-bold text-gray-400">
                         {item.productName?.charAt(0) || 'P'}
                      </div>
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-800 text-base">{item.productName}</span>
                        <span className="text-gray-500 text-sm">Qty: {item.quantity}</span>
                      </div>
                    </div>
                    <span className="font-semibold text-gray-700 text-base">${item.price?.toFixed(2)}</span>
                  </div>
                ))}
                {(!order.items || order.items.length === 0) && (
                  <p className="text-gray-500">Order items details not available.</p>
                )}
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
