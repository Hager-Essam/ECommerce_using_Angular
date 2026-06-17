import { Component, ChangeDetectionStrategy, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApiService } from '../../services/api.service';
import { ToastService } from '../../services/toast.service';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="admin-container">
      <header class="dashboard-header">
        <div class="header-text">
          <h1>🛡️ Admin Dashboard</h1>
          <p>Complete platform management and statistics</p>
        </div>
      </header>

      <!-- Statistics Overview -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-icon">👥</div>
          <div class="stat-details">
            <span class="stat-label">Total Users</span>
            <span class="stat-value">{{ stats().totalUsers }}</span>
            <span class="stat-breakdown">
              Customers: {{ stats().customers }} | Sellers: {{ stats().sellers }}
            </span>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-icon">📦</div>
          <div class="stat-details">
            <span class="stat-label">Total Products</span>
            <span class="stat-value">{{ stats().totalProducts }}</span>
            <span class="stat-breakdown">
              Active: {{ stats().activeProducts }} | Low Stock: {{ stats().lowStock }}
            </span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">🛒</div>
          <div class="stat-details">
            <span class="stat-label">Total Orders</span>
            <span class="stat-value">{{ stats().totalOrders }}</span>
            <span class="stat-breakdown">
              Pending: {{ stats().pendingOrders }} | Completed: {{ stats().completedOrders }}
            </span>
          </div>
        </div>

        <div class="stat-card revenue">
          <div class="stat-icon">💰</div>
          <div class="stat-details">
            <span class="stat-label">Total Revenue</span>
            <span class="stat-value">\${{ stats().totalRevenue }}</span>
            <span class="stat-breakdown">From all completed orders</span>
          </div>
        </div>
      </div>

      <!-- Tab Navigation -->
      <div class="tabs">
        <button 
          class="tab-btn" 
          [class.active]="activeTab() === 'products'"
          (click)="activeTab.set('products')">
          📦 Products ({{ products().length }})
        </button>
        <button 
          class="tab-btn" 
          [class.active]="activeTab() === 'users'"
          (click)="loadUsers(); activeTab.set('users')">
          👥 Users ({{ users().length }})
        </button>
        <button 
          class="tab-btn" 
          [class.active]="activeTab() === 'orders'"
          (click)="loadAllOrders(); activeTab.set('orders')">
          🛒 Orders ({{ allOrders().length }})
        </button>
        <button 
          class="tab-btn" 
          [class.active]="activeTab() === 'sellers'"
          (click)="loadSellers(); activeTab.set('sellers')">
          🏪 Sellers ({{ sellers().length }})
        </button>
      </div>

      <!-- Products Tab -->
      @if (activeTab() === 'products') {
        <div class="tab-content">
          <div class="content-header">
            <h2>Product Management</h2>
            <button class="add-btn" routerLink="/products/add">
              <span class="plus">＋</span> Add Product
            </button>
          </div>

          <div class="table-container box-shadow">
            <table class="dashboard-table">
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Product</th>
                  <th>Seller</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                @for (product of products(); track product.id) {
                  <tr>
                    <td>
                      <img [src]="product.thumbnail" [alt]="product.title" class="product-thumb">
                    </td>
                    <td>
                      <div class="prd-info">
                        <span class="prd-title">{{ product.title }}</span>
                        <span class="prd-id">ID: {{ product.id }}</span>
                      </div>
                    </td>
                    <td>{{ product.sellerId || 'N/A' }}</td>
                    <td><span class="category-tag">{{ product.category }}</span></td>
                    <td class="font-bold">\${{ product.price }}</td>
                    <td>
                      <span class="stock-pill" [class.low-stock]="product.stock < 5">
                        {{ product.stock }} units
                      </span>
                    </td>
                    <td>
                      <div class="action-group">
                        <button class="edit-btn" [routerLink]="['/products/edit', product.id]">Edit</button>
                        <button class="delete-btn" (click)="deleteProduct(product.id)">Delete</button>
                      </div>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      }

      <!-- Users Tab -->
      @if (activeTab() === 'users') {
        <div class="tab-content">
          <div class="content-header">
            <h2>User Management</h2>
          </div>

          <div class="table-container box-shadow">
            <table class="dashboard-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Joined</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                @for (user of users(); track user.id) {
                  <tr>
                    <td class="font-bold">{{ user.fullName }}</td>
                    <td>{{ user.email }}</td>
                    <td>
                      <span class="role-badge" [class]="user.role">
                        {{ user.role }}
                      </span>
                    </td>
                    <td>{{ user.createdAt | date: 'MMM d, y' }}</td>
                    <td>
                      <div class="action-group">
                        <button class="edit-btn" (click)="changeUserRole(user)">Change Role</button>
                        <button class="delete-btn" (click)="deleteUser(user.id, user.email)">Delete</button>
                      </div>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      }

      <!-- Orders Tab -->
      @if (activeTab() === 'orders') {
        <div class="tab-content">
          <div class="content-header">
            <h2>Order Management</h2>
          </div>

          <div class="table-container box-shadow">
            <table class="dashboard-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Items</th>
                  <th>Total</th>
                  <th>Status</th>
                  <th>Date</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                @for (order of allOrders(); track order.id) {
                  <tr>
                    <td class="font-bold">{{ order.id }}</td>
                    <td>{{ order.userId }}</td>
                    <td>{{ order.items?.length || 0 }} items</td>
                    <td class="font-bold">\${{ order.totalAmount }}</td>
                    <td>
                      <span class="status-badge" [class]="order.status">
                        {{ order.status }}
                      </span>
                    </td>
                    <td>{{ order.createdAt | date: 'MMM d, y' }}</td>
                    <td>
                      <select 
                        class="status-select" 
                        [value]="order.status"
                        (change)="updateOrderStatus(order.id, $event)">
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      }

      <!-- Sellers Tab -->
      @if (activeTab() === 'sellers') {
        <div class="tab-content">
          <div class="content-header">
            <h2>Seller Management</h2>
          </div>

          <div class="sellers-grid">
            @for (seller of sellers(); track seller.id) {
              <div class="seller-card box-shadow">
                <div class="seller-header">
                  <h3>{{ seller.fullName }}</h3>
                  <span class="role-badge seller">Seller</span>
                </div>
                <div class="seller-info">
                  <p><strong>Email:</strong> {{ seller.email }}</p>
                  <p><strong>Products:</strong> {{ getSellerProductCount(seller.id) }}</p>
                  <p><strong>Joined:</strong> {{ seller.createdAt | date: 'MMM d, y' }}</p>
                </div>
                <div class="seller-actions">
                  <button class="view-btn" (click)="viewSellerProducts(seller.id)">
                    View Products
                  </button>
                </div>
              </div>
            }
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .admin-container { padding: 2rem 5%; background: #f8fafc; min-height: 100vh; }
    
    .dashboard-header { text-align: center; margin-bottom: 2rem; }
    .dashboard-header h1 { font-size: 2.5rem; color: #0f172a; font-weight: 800; margin-bottom: 0.5rem; }
    .dashboard-header p { color: #64748b; font-size: 1.1rem; }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2rem;
    }

    .stat-card {
      background: white;
      padding: 1.5rem;
      border-radius: 16px;
      border: 1px solid #e2e8f0;
      display: flex;
      gap: 1rem;
      align-items: flex-start;
      transition: transform 0.2s;
    }

    .stat-card:hover { transform: translateY(-4px); box-shadow: 0 8px 20px rgba(0,0,0,0.1); }
    .stat-card.revenue { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; }

    .stat-icon { font-size: 2.5rem; }
    .stat-details { display: flex; flex-direction: column; flex: 1; }
    .stat-label { font-size: 0.85rem; color: #64748b; text-transform: uppercase; letter-spacing: 0.05em; }
    .stat-card.revenue .stat-label { color: rgba(255,255,255,0.9); }
    .stat-value { font-size: 2rem; font-weight: 800; color: #0f172a; margin: 0.25rem 0; }
    .stat-card.revenue .stat-value { color: white; }
    .stat-breakdown { font-size: 0.75rem; color: #94a3b8; }
    .stat-card.revenue .stat-breakdown { color: rgba(255,255,255,0.8); }

    .tabs {
      display: flex;
      gap: 1rem;
      margin-bottom: 2rem;
      border-bottom: 2px solid #e2e8f0;
      overflow-x: auto;
    }

    .tab-btn {
      padding: 1rem 1.5rem;
      background: none;
      border: none;
      border-bottom: 3px solid transparent;
      cursor: pointer;
      font-weight: 600;
      color: #64748b;
      transition: all 0.2s;
      white-space: nowrap;
    }

    .tab-btn:hover { color: #0f172a; }
    .tab-btn.active {
      color: #0f172a;
      border-bottom-color: #0f172a;
    }

    .tab-content { animation: fadeIn 0.3s; }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

    .content-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
    }

    .content-header h2 { font-size: 1.5rem; color: #0f172a; font-weight: 700; }

    .add-btn {
      padding: 0.8rem 1.5rem;
      background: #0f172a;
      color: white;
      border: none;
      border-radius: 10px;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      gap: 0.5rem;
      transition: background 0.2s;
    }

    .add-btn:hover { background: #1e293b; }

    .table-container { background: white; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0; }
    .dashboard-table { width: 100%; border-collapse: collapse; text-align: left; }
    .dashboard-table th { background: #f1f5f9; padding: 1rem; font-size: 0.8rem; text-transform: uppercase; color: #475569; border-bottom: 1px solid #e2e8f0; }
    .dashboard-table td { padding: 1rem; border-bottom: 1px solid #f1f5f9; vertical-align: middle; }

    .product-thumb { width: 50px; height: 50px; border-radius: 8px; object-fit: cover; }
    .prd-info { display: flex; flex-direction: column; }
    .prd-title { font-weight: 600; color: #1e293b; }
    .prd-id { font-size: 0.75rem; color: #94a3b8; }

    .category-tag { background: #f1f5f9; padding: 0.25rem 0.75rem; border-radius: 6px; font-size: 0.8rem; color: #475569; }

    .stock-pill { padding: 0.25rem 0.75rem; border-radius: 50px; font-size: 0.8rem; background: #dcfce7; color: #166534; }
    .stock-pill.low-stock { background: #fee2e2; color: #991b1b; }

    .role-badge {
      padding: 0.25rem 0.75rem;
      border-radius: 50px;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
    }
    .role-badge.customer { background: #dbeafe; color: #1e40af; }
    .role-badge.seller { background: #fef3c7; color: #92400e; }
    .role-badge.admin { background: #fce7f3; color: #831843; }

    .status-badge {
      padding: 0.25rem 0.75rem;
      border-radius: 50px;
      font-size: 0.75rem;
      font-weight: 600;
    }
    .status-badge.pending { background: #fef3c7; color: #92400e; }
    .status-badge.processing { background: #dbeafe; color: #1e40af; }
    .status-badge.shipped { background: #e0e7ff; color: #3730a3; }
    .status-badge.delivered { background: #dcfce7; color: #166534; }
    .status-badge.cancelled { background: #fee2e2; color: #991b1b; }

    .status-select {
      padding: 0.5rem;
      border: 1px solid #e2e8f0;
      border-radius: 6px;
      font-size: 0.85rem;
      cursor: pointer;
    }

    .action-group { display: flex; gap: 0.75rem; }
    .edit-btn, .delete-btn, .view-btn { padding: 0.4rem 1rem; border-radius: 6px; font-size: 0.85rem; font-weight: 600; cursor: pointer; border: none; transition: all 0.2s; }
    
    .edit-btn, .view-btn { background: #e2e8f0; color: #1e293b; }
    .edit-btn:hover, .view-btn:hover { background: #cbd5e1; }

    .delete-btn { background: #fee2e2; color: #991b1b; }
    .delete-btn:hover { background: #fecaca; }

    .sellers-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
      gap: 1.5rem;
    }

    .seller-card {
      background: white;
      border-radius: 16px;
      padding: 1.5rem;
      border: 1px solid #e2e8f0;
    }

    .seller-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1rem;
    }

    .seller-header h3 { font-size: 1.2rem; color: #0f172a; margin: 0; }

    .seller-info p { margin: 0.5rem 0; color: #64748b; }
    .seller-info strong { color: #1e293b; }

    .seller-actions { margin-top: 1rem; }
    .seller-actions .view-btn { width: 100%; padding: 0.75rem; }

    .font-bold { font-weight: 700; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminDashboardComponent implements OnInit {
  private api = inject(ApiService);
  private toastService = inject(ToastService);
  private router = inject(Router);

  activeTab = signal<string>('products');
  products = signal<any[]>([]);
  users = signal<any[]>([]);
  allOrders = signal<any[]>([]);
  sellers = signal<any[]>([]);

  stats = signal({
    totalUsers: 0,
    customers: 0,
    sellers: 0,
    totalProducts: 0,
    activeProducts: 0,
    lowStock: 0,
    totalOrders: 0,
    pendingOrders: 0,
    completedOrders: 0,
    totalRevenue: '0.00'
  });

  ngOnInit() {
    this.loadDashboardStats();
    this.loadProducts();
  }

  loadDashboardStats() {
    this.api.getDashboardStats().subscribe({
      next: (response) => {
        const statsData = response.stats || response;
        this.stats.set({
          totalUsers: statsData.overview?.totalUsers || 0,
          customers: statsData.users?.customers || 0,
          sellers: statsData.users?.sellers || 0,
          totalProducts: statsData.overview?.totalProducts || 0,
          activeProducts: statsData.products?.active || 0,
          lowStock: statsData.products?.lowStock || 0,
          totalOrders: statsData.overview?.totalOrders || 0,
          pendingOrders: statsData.orders?.pending || 0,
          completedOrders: statsData.orders?.completed || 0,
          totalRevenue: statsData.overview?.totalRevenue || '0.00'
        });
      },
      error: (err) => console.error('Error loading stats:', err)
    });
  }

  loadProducts() {
    this.api.getProducts().subscribe({
      next: (response) => {
        const products = response.products || response;
        this.products.set(products);
      },
      error: (err) => {
        console.error('Error loading products:', err);
        this.toastService.show('Failed to load products', 'error');
      }
    });
  }

  loadUsers() {
    if (this.users().length > 0) return; // Already loaded
    
    this.api.getAllUsers().subscribe({
      next: (response) => {
        const users = response.users || response;
        this.users.set(users);
      },
      error: (err) => {
        console.error('Error loading users:', err);
        this.toastService.show('Failed to load users', 'error');
      }
    });
  }

  loadAllOrders() {
    if (this.allOrders().length > 0) return; // Already loaded
    
    this.api.getAllOrders().subscribe({
      next: (response) => {
        const orders = response.orders || response;
        this.allOrders.set(orders);
      },
      error: (err) => {
        console.error('Error loading orders:', err);
        this.toastService.show('Failed to load orders', 'error');
      }
    });
  }

  loadSellers() {
    if (this.sellers().length > 0) return; // Already loaded
    
    this.api.getAllUsers().subscribe({
      next: (response) => {
        const users = response.users || response;
        const sellerUsers = users.filter((u: any) => u.role === 'seller');
        this.sellers.set(sellerUsers);
      },
      error: (err) => console.error('Error loading sellers:', err)
    });
  }

  deleteProduct(id: string) {
    if (confirm('Are you sure you want to delete this product?')) {
      this.api.deleteProduct(id).subscribe({
        next: () => {
          this.products.update(prev => prev.filter(p => p.id !== id));
          this.toastService.show('Product deleted successfully', 'success');
          this.loadDashboardStats(); // Refresh stats
        },
        error: (err) => {
          console.error('Error deleting product:', err);
          this.toastService.show(
            err.error?.error || 'Failed to delete product',
            'error'
          );
        }
      });
    }
  }

  deleteUser(id: string, email: string) {
    if (confirm(`Are you sure you want to delete user: ${email}?`)) {
      this.api.deleteUser(id).subscribe({
        next: () => {
          this.users.update(prev => prev.filter(u => u.id !== id));
          this.toastService.show('User deleted successfully', 'success');
          this.loadDashboardStats(); // Refresh stats
        },
        error: (err) => {
          console.error('Error deleting user:', err);
          this.toastService.show(err.error?.error || 'Failed to delete user', 'error');
        }
      });
    }
  }

  changeUserRole(user: any) {
    const newRole = prompt(`Change role for ${user.email}.\nCurrent: ${user.role}\nEnter new role (customer/seller/admin):`, user.role);
    
    if (newRole && ['customer', 'seller', 'admin'].includes(newRole.toLowerCase())) {
      this.api.changeUserRole(user.id, newRole.toLowerCase()).subscribe({
        next: () => {
          this.users.update(prev => prev.map(u => 
            u.id === user.id ? { ...u, role: newRole.toLowerCase() } : u
          ));
          this.toastService.show(`Role changed to ${newRole} successfully`, 'success');
        },
        error: (err) => {
          console.error('Error changing role:', err);
          this.toastService.show(err.error?.error || 'Failed to change role', 'error');
        }
      });
    }
  }

  updateOrderStatus(orderId: string, event: any) {
    const newStatus = event.target.value;
    
    this.api.updateOrderStatus(orderId, newStatus).subscribe({
      next: () => {
        this.allOrders.update(prev => prev.map(o => 
          o.id === orderId ? { ...o, status: newStatus } : o
        ));
        this.toastService.show('Order status updated', 'success');
      },
      error: (err) => {
        console.error('Error updating order status:', err);
        this.toastService.show(err.error?.error || 'Failed to update status', 'error');
      }
    });
  }

  getSellerProductCount(sellerId: string): number {
    return this.products().filter(p => p.sellerId === sellerId).length;
  }

  viewSellerProducts(sellerId: string) {
    this.activeTab.set('products');
    // Could filter products by seller
    this.toastService.show(`Showing all products (seller filter coming soon)`, 'info');
  }
}
