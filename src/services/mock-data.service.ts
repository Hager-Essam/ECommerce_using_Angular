import { Injectable } from '@angular/core';
import { Observable, of, delay, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  
  // Mock Products Data
  private mockProducts = [
    {
      id: "1",
      title: "Essence Mascara Lash Princess",
      description: "The Essence Mascara Lash Princess Volume Mascara features a unique sculpted fiber brush.",
      category: "beauty",
      price: 9.99,
      stock: 40,
      thumbnail: "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/thumbnail.webp",
      quantity: 0
    },
    {
      id: "2",
      title: "Red Lipstick Matte",
      description: "Long-lasting matte finish lipstick in vibrant red color.",
      category: "beauty",
      price: 12.99,
      stock: 25,
      thumbnail: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=500&auto=format&fit=crop",
      quantity: 0
    },
    {
      id: "3",
      title: "Powder Canister",
      description: "The Powder Canister is a finely milled setting powder designed to matte skin.",
      category: "beauty",
      price: 14.99,
      stock: 15,
      thumbnail: "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/thumbnail.webp",
      quantity: 0
    },
    {
      id: "4",
      title: "Elegant Gold Earring",
      description: "Beautiful gold-plated earrings perfect for any occasion.",
      category: "jewelry",
      price: 69.99,
      stock: 8,
      thumbnail: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&auto=format&fit=crop",
      quantity: 0
    },
    {
      id: "5",
      title: "Gucci Bloom Luxury Perfume",
      description: "A rich and sophisticated fragrance with floral notes.",
      category: "fragrance",
      price: 120,
      stock: 12,
      thumbnail: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500&auto=format&fit=crop",
      quantity: 0
    },
    {
      id: "6",
      title: "Diamond Necklace",
      description: "Stunning sterling silver necklace with crystal pendant.",
      category: "jewelry",
      price: 89.99,
      stock: 5,
      thumbnail: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=500&auto=format&fit=crop",
      quantity: 0
    },
    {
      id: "7",
      title: "Chanel No. 5 Perfume",
      description: "Classic and timeless fragrance for women.",
      category: "fragrance",
      price: 135,
      stock: 10,
      thumbnail: "https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=500&auto=format&fit=crop",
      quantity: 0
    },
    {
      id: "8",
      title: "Eye Shadow Palette",
      description: "12-color eye shadow palette with matte and shimmer finishes.",
      category: "beauty",
      price: 24.99,
      stock: 30,
      thumbnail: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=500&auto=format&fit=crop",
      quantity: 0
    }
  ];

  // Mock Users Data
  private mockUsers = [
    {
      fullName: "Admin User",
      email: "admin@skystore.com",
      password: "admin",
      role: "admin",
      id: "admin-1"
    },
    {
      fullName: "Standard User",
      email: "user@skystore.com",
      password: "user",
      role: "user",
      id: "user-1"
    },
    {
      fullName: "John Doe",
      email: "john@example.com",
      password: "john123",
      role: "user",
      id: "user-2"
    }
  ];

  // Mock Orders Data
  private mockOrders = [
    {
      id: "ord-1",
      userId: "user-1",
      date: "2026-06-10",
      totalAmount: 129.98,
      status: "Delivered",
      items: [
        {
          productId: "1",
          title: "Essence Mascara",
          price: 9.99,
          quantity: 1
        },
        {
          productId: "5",
          title: "Gucci Bloom",
          price: 120,
          quantity: 1
        }
      ]
    },
    {
      id: "ord-2",
      userId: "user-1",
      date: "2026-06-14",
      totalAmount: 69.99,
      status: "Delivered",
      items: [
        {
          productId: "4",
          title: "Elegant Gold Earring",
          price: 69.99,
          quantity: 1
        }
      ]
    }
  ];

  // Mock Favorites Data
  private mockFavorites: any[] = [
    {
      id: "fav-1",
      userId: "user-1",
      productId: "1"
    },
    {
      id: "fav-2",
      userId: "user-1",
      productId: "5"
    }
  ];

  constructor() {
    // Load data from localStorage if available
    this.loadFromLocalStorage();
  }

  // ============ PRODUCTS ============

  getAllProducts(): Observable<any[]> {
    return of([...this.mockProducts]).pipe(delay(300));
  }

  getProductById(id: string | number): Observable<any> {
    const product = this.mockProducts.find(p => p.id === id.toString());
    if (product) {
      return of({ ...product }).pipe(delay(200));
    }
    return throwError(() => new Error('Product not found'));
  }

  getProductsByCategory(category: string): Observable<any[]> {
    if (category === 'all' || category === '') {
      return this.getAllProducts();
    }
    const filtered = this.mockProducts.filter(p => p.category === category);
    return of([...filtered]).pipe(delay(300));
  }

  createProduct(product: any): Observable<any> {
    const newProduct = {
      ...product,
      id: this.generateId(),
      quantity: 0
    };
    this.mockProducts.push(newProduct);
    this.saveToLocalStorage();
    return of(newProduct).pipe(delay(300));
  }

  updateProduct(id: string | number, product: any): Observable<any> {
    const index = this.mockProducts.findIndex(p => p.id === id.toString());
    if (index !== -1) {
      this.mockProducts[index] = { ...this.mockProducts[index], ...product, id: id.toString() };
      this.saveToLocalStorage();
      return of(this.mockProducts[index]).pipe(delay(300));
    }
    return throwError(() => new Error('Product not found'));
  }

  deleteProduct(id: string | number): Observable<void> {
    const index = this.mockProducts.findIndex(p => p.id === id.toString());
    if (index !== -1) {
      this.mockProducts.splice(index, 1);
      this.saveToLocalStorage();
      return of(void 0).pipe(delay(300));
    }
    return throwError(() => new Error('Product not found'));
  }

  // ============ USERS ============

  getAllUsers(): Observable<any[]> {
    return of([...this.mockUsers]).pipe(delay(300));
  }

  getUserById(id: string): Observable<any> {
    const user = this.mockUsers.find(u => u.id === id);
    if (user) {
      return of({ ...user }).pipe(delay(200));
    }
    return throwError(() => new Error('User not found'));
  }

  createUser(user: any): Observable<any> {
    const newUser = {
      ...user,
      id: this.generateId(),
      role: user.role || 'user'
    };
    this.mockUsers.push(newUser);
    this.saveToLocalStorage();
    return of(newUser).pipe(delay(300));
  }

  login(email: string, password: string): Observable<any> {
    const user = this.mockUsers.find(u => u.email === email && u.password === password);
    if (user) {
      const { password: _, ...userWithoutPassword } = user;
      return of({
        success: true,
        user: userWithoutPassword,
        token: 'mock-token-' + user.id
      }).pipe(delay(500));
    }
    return throwError(() => new Error('Invalid email or password'));
  }

  // ============ ORDERS ============

  getOrders(userId?: string): Observable<any[]> {
    if (userId) {
      const filtered = this.mockOrders.filter(o => o.userId === userId);
      return of([...filtered]).pipe(delay(300));
    }
    return of([...this.mockOrders]).pipe(delay(300));
  }

  createOrder(order: any): Observable<any> {
    const newOrder = {
      ...order,
      id: this.generateId(),
      date: new Date().toISOString().split('T')[0],
      status: order.status || 'Pending'
    };
    this.mockOrders.push(newOrder);
    this.saveToLocalStorage();
    return of(newOrder).pipe(delay(300));
  }

  // ============ FAVORITES ============

  getFavorites(userId: string): Observable<any[]> {
    const filtered = this.mockFavorites.filter(f => f.userId === userId);
    return of([...filtered]).pipe(delay(300));
  }

  addFavorite(userId: string, productId: string): Observable<any> {
    // Check if already exists
    const exists = this.mockFavorites.find(
      f => f.userId === userId && f.productId === productId
    );
    
    if (exists) {
      return throwError(() => new Error('Product already in favorites'));
    }

    const newFavorite = {
      id: this.generateId(),
      userId,
      productId
    };
    this.mockFavorites.push(newFavorite);
    this.saveToLocalStorage();
    return of(newFavorite).pipe(delay(300));
  }

  removeFavorite(favId: string): Observable<void> {
    const index = this.mockFavorites.findIndex(f => f.id === favId);
    if (index !== -1) {
      this.mockFavorites.splice(index, 1);
      this.saveToLocalStorage();
      return of(void 0).pipe(delay(300));
    }
    return throwError(() => new Error('Favorite not found'));
  }

  // ============ HELPERS ============

  private generateId(): string {
    return 'id-' + Math.random().toString(36).substr(2, 9) + '-' + Date.now();
  }

  private saveToLocalStorage(): void {
    try {
      localStorage.setItem('mockProducts', JSON.stringify(this.mockProducts));
      localStorage.setItem('mockUsers', JSON.stringify(this.mockUsers));
      localStorage.setItem('mockOrders', JSON.stringify(this.mockOrders));
      localStorage.setItem('mockFavorites', JSON.stringify(this.mockFavorites));
    } catch (e) {
      console.warn('Failed to save to localStorage:', e);
    }
  }

  private loadFromLocalStorage(): void {
    try {
      const products = localStorage.getItem('mockProducts');
      const users = localStorage.getItem('mockUsers');
      const orders = localStorage.getItem('mockOrders');
      const favorites = localStorage.getItem('mockFavorites');

      if (products) this.mockProducts = JSON.parse(products);
      if (users) this.mockUsers = JSON.parse(users);
      if (orders) this.mockOrders = JSON.parse(orders);
      if (favorites) this.mockFavorites = JSON.parse(favorites);
    } catch (e) {
      console.warn('Failed to load from localStorage:', e);
    }
  }

  // Reset to default data
  resetData(): void {
    localStorage.removeItem('mockProducts');
    localStorage.removeItem('mockUsers');
    localStorage.removeItem('mockOrders');
    localStorage.removeItem('mockFavorites');
    location.reload();
  }
}
