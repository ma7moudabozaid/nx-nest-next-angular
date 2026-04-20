import { Order, PlaceOrderDto } from '@saas/api-interfaces';
import { useAuthStore } from '@saas/portal-auth-data-access';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

export const orderApi = {
  async placeOrder(dto: PlaceOrderDto): Promise<Order> {
    const token = useAuthStore.getState().token;
    
    // Using fetch directly as per the portal architecture
    const res = await fetch(`${API_URL}/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: JSON.stringify(dto),
    });

    if (!res.ok) {
      const errorData = await res.json().catch(() => ({}));
      throw new Error(errorData.message || 'Failed to place order');
    }
    
    return res.json();
  },

  async getMyOrders(): Promise<Order[]> {
    const token = useAuthStore.getState().token;
    
    const res = await fetch(`${API_URL}/orders/my-orders`, {
      headers: {
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
    });

    if (!res.ok) {
      throw new Error('Failed to fetch orders');
    }
    
    return res.json();
  },
};
