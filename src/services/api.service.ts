import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  // Get authorization headers
  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('authToken');
    return new HttpHeaders({
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` })
    });
  }

  // Authentication
  register(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/register`, data);
  }

  login(email: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/auth/login`, { email, password });
  }

  getProfile(): Observable<any> {
    return this.http.get(`${this.apiUrl}/auth/profile`, {
      headers: this.getAuthHeaders()
    });
  }

  updateProfile(data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/auth/profile`, data, {
      headers: this.getAuthHeaders()
    });
  }

  changePassword(currentPassword: string, newPassword: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/auth/change-password`, 
      { currentPassword, newPassword },
      { headers: this.getAuthHeaders() }
    );
  }

  // Products
  getProducts(params?: any): Observable<any> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key]) {
          httpParams = httpParams.set(key, params[key]);
        }
      });
    }
    return this.http.get(`${this.apiUrl}/products`, { params: httpParams });
  }

  getProductById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/${id}`);
  }

  searchProducts(query: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/search/query`, {
      params: { q: query }
    });
  }

  getProductsByCategory(category: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/products/category/${category}`);
  }

  createProduct(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/products`, data, {
      headers: this.getAuthHeaders()
    });
  }

  updateProduct(id: string, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/products/${id}`, data, {
      headers: this.getAuthHeaders()
    });
  }

  deleteProduct(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/products/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  updateProductStock(id: string, stock: number): Observable<any> {
    return this.http.patch(`${this.apiUrl}/products/${id}/stock`, 
      { stock },
      { headers: this.getAuthHeaders() }
    );
  }

  // Orders
  getAllOrders(): Observable<any> {
    return this.http.get(`${this.apiUrl}/orders`, {
      headers: this.getAuthHeaders()
    });
  }

  getUserOrders(userId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/orders/user/${userId}`, {
      headers: this.getAuthHeaders()
    });
  }

  getOrderById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/orders/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  createOrder(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/orders`, data, {
      headers: this.getAuthHeaders()
    });
  }

  updateOrderStatus(id: string, status: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/orders/${id}/status`, 
      { status },
      { headers: this.getAuthHeaders() }
    );
  }

  cancelOrder(id: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/orders/${id}/cancel`, {}, {
      headers: this.getAuthHeaders()
    });
  }

  // Favorites
  getUserFavorites(userId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/favorites/user/${userId}`, {
      headers: this.getAuthHeaders()
    });
  }

  addFavorite(productId: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/favorites`, 
      { productId },
      { headers: this.getAuthHeaders() }
    );
  }

  removeFavorite(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/favorites/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  removeFavoriteByProduct(productId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/favorites/product/${productId}`, {
      headers: this.getAuthHeaders()
    });
  }

  // Payment
  createPaymentIntent(data: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/payment/create-intent`, data, {
      headers: this.getAuthHeaders()
    });
  }

  confirmPayment(paymentId: string, paymentMethodId?: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/payment/confirm`, 
      { paymentId, paymentMethodId },
      { headers: this.getAuthHeaders() }
    );
  }

  getPayment(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/payment/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  getUserPayments(userId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/payment/user/${userId}`, {
      headers: this.getAuthHeaders()
    });
  }

  // Users (Admin)
  getAllUsers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/users`, {
      headers: this.getAuthHeaders()
    });
  }

  getUserById(id: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/users/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  updateUser(id: string, data: any): Observable<any> {
    return this.http.put(`${this.apiUrl}/users/${id}`, data, {
      headers: this.getAuthHeaders()
    });
  }

  deleteUser(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/users/${id}`, {
      headers: this.getAuthHeaders()
    });
  }

  changeUserRole(id: string, role: string): Observable<any> {
    return this.http.patch(`${this.apiUrl}/users/${id}/role`, 
      { role },
      { headers: this.getAuthHeaders() }
    );
  }

  // Statistics
  getDashboardStats(): Observable<any> {
    return this.http.get(`${this.apiUrl}/stats/dashboard`, {
      headers: this.getAuthHeaders()
    });
  }

  getSalesStats(params?: any): Observable<any> {
    let httpParams = new HttpParams();
    if (params) {
      Object.keys(params).forEach(key => {
        if (params[key]) {
          httpParams = httpParams.set(key, params[key]);
        }
      });
    }
    return this.http.get(`${this.apiUrl}/stats/sales`, {
      params: httpParams,
      headers: this.getAuthHeaders()
    });
  }

  getProductPerformance(): Observable<any> {
    return this.http.get(`${this.apiUrl}/stats/products/performance`, {
      headers: this.getAuthHeaders()
    });
  }
}
