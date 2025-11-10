import { Injectable, signal, computed } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, of, delay, throwError } from 'rxjs';
import { User, LoginCredentials, AuthResponse } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly currentUserSignal = signal<User | null>(null);
  private readonly tokenSignal = signal<string | null>(
    localStorage.getItem('token')
  );

  readonly currentUser = this.currentUserSignal.asReadonly();
  readonly isAuthenticated = computed(() => !!this.tokenSignal());

  constructor(private router: Router) {
    const token = this.tokenSignal();
    if (token) {
      // Simulate token validation and user restoration
      const userStr = localStorage.getItem('user');
      if (userStr) {
        try {
          this.currentUserSignal.set(JSON.parse(userStr));
        } catch {
          this.logout();
        }
      }
    }
  }

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    // Mock authentication - accept any email/password for demo
    if (credentials.email && credentials.password) {
      const mockUser: User = {
        id: '1',
        email: credentials.email,
        name: credentials.email.split('@')[0],
        role: 'admin',
        createdAt: new Date(),
        status: 'active'
      };

      const mockToken = this.generateMockToken();
      
      return of({
        token: mockToken,
        user: mockUser
      }).pipe(delay(500));
    }

    return throwError(() => new Error('Invalid credentials'));
  }

  logout(): void {
    this.tokenSignal.set(null);
    this.currentUserSignal.set(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    this.router.navigate(['/auth/login']);
  }

  setAuth(token: string, user: User): void {
    this.tokenSignal.set(token);
    this.currentUserSignal.set(user);
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
  }

  getToken(): string | null {
    return this.tokenSignal();
  }

  private generateMockToken(): string {
    return 'mock-jwt-token-' + Date.now();
  }
}


