import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Order } from '@saas/api-interfaces';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({ providedIn: 'root' })
export class OrdersService {
  private http = inject(HttpClient);
  
  private ordersSubject = new BehaviorSubject<Order[]>([]);
  public orders$ = this.ordersSubject.asObservable();

  loadOrders(): Observable<{items: Order[], total: number}> {
    return this.http.get<{items: Order[], total: number}>('/api/orders').pipe(
      tap((res) => {
        this.ordersSubject.next(res.items);
      })
    );
  }

  updateStatus(id: string, status: string) {
    return this.http.patch(`/api/orders/${id}/status`, { status });
  }
}
