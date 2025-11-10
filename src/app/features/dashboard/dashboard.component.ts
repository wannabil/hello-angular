import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { ApiService, DashboardMetrics } from '../../core/services/api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatGridListModule, MatIconModule, NgxChartsModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.sass'
})
export class DashboardComponent implements OnInit {
  metrics = signal<DashboardMetrics | null>(null);
  revenueData: any[] = [];
  roleDistribution: any[] = [];

  // Chart options
  revenueChartOptions = {
    showXAxis: true,
    showYAxis: true,
    gradient: false,
    showLegend: false,
    showXAxisLabel: true,
    xAxisLabel: 'Month',
    showYAxisLabel: true,
    yAxisLabel: 'Revenue ($)',
    colorScheme: 'vivid' as any
  };

  pieChartOptions = {
    showLabels: true,
    isDoughnut: false,
    colorScheme: 'vivid' as any
  };

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadMetrics();
    this.loadChartData();
  }

  loadMetrics(): void {
    this.apiService.getDashboardMetrics().subscribe({
      next: (data) => this.metrics.set(data),
      error: (err) => console.error('Error loading metrics:', err)
    });
  }

  loadChartData(): void {
    this.apiService.getRevenueData().subscribe({
      next: (data) => {
        this.revenueData = data;
      }
    });

    this.apiService.getUserRoleDistribution().subscribe({
      next: (data) => {
        this.roleDistribution = data;
      }
    });
  }
}

