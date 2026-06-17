import { Component, ChangeDetectionStrategy, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="orders-container">
      <header class="page-header">
        <h1>My Purchase History</h1>
        <p>Manage and track your premium orders from SkyStore.</p>
      </header>

      <div class="table-wrapper box-shadow">
        <table class="premium-table">
          <thead>
            <tr>
              <th>Order Number</th>
              <th>Date</th>
              <th>Products</th>
              <th>Total Amount</th>
              <th>Payment</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            @for (order of orders(); track order.id) {
              <tr>
                <td class="font-bold">#{{ order.orderNumber || order.id }}</td>
                <td>{{ order.createdAt | date:'mediumDate' }}</td>
                <td>
                  <ul class="product-list">
                    @for (item of order.items; track item.productId) {
                      <li>{{ item.title }} (x{{ item.quantity }})</li>
                    }
                  </ul>
                </td>
                <td class="amount">\${{ order.totalAmount }}</td>
                <td>
                  <span class="payment-badge" [class]="order.paymentStatus">
                    {{ order.paymentStatus || 'pending' }}
                  </span>
                </td>
                <td>
                  <span class="status-badge" [class]="order.status.toLowerCase()">
                    {{ order.status }}
                  </span>
                </td>
              </tr>
            } @empty {
              <tr>
                <td colspan="6" class="empty-state">No orders found. Start shopping!</td>
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [`
    .orders-container {
      padding: 3rem 5%;
      background: #fdfdfd;
      min-height: 90vh;
    }

    .page-header {
      margin-bottom: 2.5rem;
    }

    .page-header h1 {
      font-size: 2.2rem;
      color: #0f172a;
      font-weight: 700;
    }

    .page-header p {
      color: #64748b;
    }

    .table-wrapper {
      background: white;
      border-radius: 12px;
      overflow: hidden;
      border: 1px solid #e2e8f0;
    }

    .premium-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
    }

    .premium-table th {
      background: #1e293b;
      color: white;
      padding: 1.25rem;
      font-weight: 500;
      text-transform: uppercase;
      font-size: 0.8rem;
      letter-spacing: 0.05em;
    }

    .premium-table td {
      padding: 1.25rem;
      border-bottom: 1px solid #f1f5f9;
      color: #334155;
    }

    .amount {
      font-weight: 600;
      color: #0f172a;
    }

    .status-badge, .payment-badge {
      padding: 0.4rem 1rem;
      border-radius: 20px;
      font-size: 0.85rem;
      font-weight: 500;
      text-transform: capitalize;
    }

    .status-badge.delivered { background: #dcfce7; color: #166534; }
    .status-badge.pending { background: #fef9c3; color: #854d0e; }
    .status-badge.processing { background: #dbeafe; color: #1e40af; }
    .status-badge.shipped { background: #e0e7ff; color: #4338ca; }
    .status-badge.cancelled { background: #fee2e2; color: #991b1b; }

    .payment-badge.paid { background: #dcfce7; color: #166534; }
    .payment-badge.pending { background: #fef9c3; color: #854d0e; }
    .payment-badge.refunded { background: #fee2e2; color: #991b1b; }

    .product-list {
      margin: 0;
      padding-left: 1rem;
      font-size: 0.9rem;
      color: #64748b;
    }

    .empty-state {
      text-align: center;
      padding: 4rem !important;
      color: #94a3b8;
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OrdersComponent implements OnInit {
  private api = inject(ApiService);
  private userService = inject(UserService);
  
  orders = signal<any[]>([]);

  ngOnInit() {
    const user = this.userService.currentUser();
    if (user) {
      this.api.getUserOrders(user.id).subscribe({
        next: (response) => {
          this.orders.set(response.orders || response);
        },
        error: (err) => {
          console.error('Error loading orders:', err);
        }
      });
    }
  }
}
