import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrdersService } from '@saas/admin-orders-data-access';

@Component({
  selector: 'admin-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css',
})
export class OrdersComponent implements OnInit {
  private ordersService = inject(OrdersService);
  orders$ = this.ordersService.orders$;

  ngOnInit() {
    this.ordersService.loadOrders().subscribe();
  }

  updateStatus(id: string, status: string) {
    this.ordersService.updateStatus(id, status).subscribe(() => this.ordersService.loadOrders().subscribe());
  }
}
