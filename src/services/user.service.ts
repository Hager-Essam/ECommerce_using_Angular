import { Injectable, signal, computed } from '@angular/core';
import { Observable } from 'rxjs';
import { tap, map } from 'rxjs/operators';
import { ApiService } from './api.service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly authKey = 'isLoggedIn';
  private readonly userKey = 'currentUser';
  private readonly tokenKey = 'authToken';

  // Signals for state management
  currentUser = signal<any | null>(this.getUserFromStorage());
  isLoggedIn = computed(() => !!this.currentUser());
  userRole = computed(() => this.currentUser()?.role || 'guest');
  isAdmin = computed(() => this.userRole() === 'admin');
  isSeller = computed(() => this.userRole() === 'seller');
  isCustomer = computed(() => this.userRole() === 'customer');

  constructor(private api: ApiService) {}

  private getUserFromStorage(): any | null {
    const userJson = localStorage.getItem(this.userKey);
    return userJson ? JSON.parse(userJson) : null;
  }

  registerUser(user: any): Observable<any> {
    return this.api.register(user).pipe(
      tap(response => {
        if (response.success && response.token) {
          this.setLoggedIn(response.user, response.token);
        }
      })
    );
  }

  login(email: string, password: string): Observable<any> {
    return this.api.login(email, password).pipe(
      tap(response => {
        if (response.success && response.token) {
          this.setLoggedIn(response.user, response.token);
        }
      })
    );
  }

  getAllUsers(): Observable<any[]> {
    return this.api.getAllUsers().pipe(
      map(response => response.users || response)
    );
  }

  setLoggedIn(user: any, token: string): void {
    localStorage.setItem(this.authKey, 'true');
    localStorage.setItem(this.userKey, JSON.stringify(user));
    localStorage.setItem(this.tokenKey, token);
    this.currentUser.set(user);
  }

  logout(): void {
    localStorage.removeItem(this.authKey);
    localStorage.removeItem(this.userKey);
    localStorage.removeItem(this.tokenKey);
    this.currentUser.set(null);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  // Favorites Logic
  getFavorites(userId: string): Observable<any[]> {
    return this.api.getUserFavorites(userId).pipe(
      map(response => response.favorites || response)
    );
  }

  addFavorite(userId: string, productId: string): Observable<any> {
    return this.api.addFavorite(productId).pipe(
      map(response => response.favorite || response)
    );
  }

  removeFavorite(favId: string): Observable<any> {
    return this.api.removeFavorite(favId);
  }

  removeFavoriteByProduct(productId: string): Observable<any> {
    return this.api.removeFavoriteByProduct(productId);
  }

  // Compatibility method for existing AuthGuard
  isLoggedInLegacy(): boolean {
    return localStorage.getItem(this.authKey) === 'true';
  }
}
