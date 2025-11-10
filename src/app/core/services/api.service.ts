import { Injectable } from '@angular/core';
import { Observable, of, delay, throwError } from 'rxjs';
import { User } from '../models/user.model';

export interface Report {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: Date;
  status: 'pending' | 'approved' | 'rejected';
}

export interface DashboardMetrics {
  totalUsers: number;
  activeUsers: number;
  totalRevenue: number;
  pendingReports: number;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private users: User[] = [
    {
      id: '1',
      email: 'john.doe@example.com',
      name: 'John Doe',
      role: 'admin',
      createdAt: new Date('2024-01-15'),
      status: 'active'
    },
    {
      id: '2',
      email: 'jane.smith@example.com',
      name: 'Jane Smith',
      role: 'user',
      createdAt: new Date('2024-02-20'),
      status: 'active'
    },
    {
      id: '3',
      email: 'bob.johnson@example.com',
      name: 'Bob Johnson',
      role: 'manager',
      createdAt: new Date('2024-03-10'),
      status: 'inactive'
    }
  ];

  private reports: Report[] = [
    {
      id: '1',
      title: 'Q1 Sales Report',
      category: 'Sales',
      amount: 50000,
      date: new Date('2024-01-15'),
      status: 'approved'
    },
    {
      id: '2',
      title: 'Marketing Campaign',
      category: 'Marketing',
      amount: 25000,
      date: new Date('2024-02-20'),
      status: 'pending'
    },
    {
      id: '3',
      title: 'IT Infrastructure',
      category: 'IT',
      amount: 75000,
      date: new Date('2024-03-10'),
      status: 'approved'
    }
  ];

  // Users CRUD
  getUsers(): Observable<User[]> {
    return of([...this.users]).pipe(delay(300));
  }

  getUserById(id: string): Observable<User> {
    const user = this.users.find(u => u.id === id);
    if (user) {
      return of({ ...user }).pipe(delay(200));
    }
    return throwError(() => new Error('User not found'));
  }

  createUser(user: Omit<User, 'id' | 'createdAt'>): Observable<User> {
    const newUser: User = {
      ...user,
      id: Date.now().toString(),
      createdAt: new Date()
    };
    this.users.push(newUser);
    return of(newUser).pipe(delay(300));
  }

  updateUser(id: string, updates: Partial<User>): Observable<User> {
    const index = this.users.findIndex(u => u.id === id);
    if (index !== -1) {
      this.users[index] = { ...this.users[index], ...updates };
      return of({ ...this.users[index] }).pipe(delay(300));
    }
    return throwError(() => new Error('User not found'));
  }

  deleteUser(id: string): Observable<void> {
    const index = this.users.findIndex(u => u.id === id);
    if (index !== -1) {
      this.users.splice(index, 1);
      return of(undefined).pipe(delay(300));
    }
    return throwError(() => new Error('User not found'));
  }

  // Reports
  getReports(): Observable<Report[]> {
    return of([...this.reports]).pipe(delay(400));
  }

  getReportsByStatus(status: Report['status']): Observable<Report[]> {
    const filtered = this.reports.filter(r => r.status === status);
    return of(filtered).pipe(delay(300));
  }

  // Dashboard Metrics
  getDashboardMetrics(): Observable<DashboardMetrics> {
    return of({
      totalUsers: this.users.length,
      activeUsers: this.users.filter(u => u.status === 'active').length,
      totalRevenue: 125000,
      pendingReports: this.reports.filter(r => r.status === 'pending').length
    }).pipe(delay(400));
  }

  // Chart Data
  getRevenueData(): Observable<{ name: string; value: number }[]> {
    return of([
      { name: 'Jan', value: 40000 },
      { name: 'Feb', value: 35000 },
      { name: 'Mar', value: 50000 },
      { name: 'Apr', value: 45000 },
      { name: 'May', value: 55000 },
      { name: 'Jun', value: 60000 }
    ]).pipe(delay(300));
  }

  getUserRoleDistribution(): Observable<{ name: string; value: number }[]> {
    const distribution = this.users.reduce((acc, user) => {
      acc[user.role] = (acc[user.role] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return of(
      Object.entries(distribution).map(([name, value]) => ({ name, value }))
    ).pipe(delay(300));
  }
}


