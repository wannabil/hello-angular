import { Injectable } from '@angular/core';
import { Observable, of, delay } from 'rxjs';

export interface Report {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: Date;
  status: 'pending' | 'approved' | 'rejected';
}

export interface DashboardMetrics {
  totalRevenue: number;
  pendingReports: number;
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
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

}


