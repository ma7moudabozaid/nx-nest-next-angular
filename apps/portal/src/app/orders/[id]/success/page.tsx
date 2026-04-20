'use client';

import { Button } from '@heroui/button';
import { Card, CardBody } from '@heroui/card';
import { useRouter } from 'next/navigation';

export default function OrderSuccessPage({ params }: { params: { id: string } }) {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center p-12 min-h-[60vh] animate-in fade-in zoom-in duration-500">
      <Card className="max-w-md w-full shadow-2xl border-none">
        <CardBody className="p-8 text-center flex flex-col items-center">
          <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mb-6">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor" className="w-10 h-10">
              <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
            </svg>
          </div>
          <h2 className="text-3xl font-black text-gray-900 mb-2">Order Confirmed!</h2>
          <p className="text-gray-500 text-lg mb-8">
            Thank you for your purchase. Your order has been successfully placed.
          </p>
          <div className="w-full flex flex-col gap-3">
            <Button color="primary" size="lg" className="font-bold shadow-lg shadow-primary/30" onPress={() => router.push('/orders')}>
              View My Orders
            </Button>
            <Button variant="flat" size="lg" className="font-bold text-gray-700" onPress={() => router.push('/products')}>
              Continue Shopping
            </Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
}
