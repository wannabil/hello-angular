import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { ApiService, Report } from '../../core/services/api.service';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    FormsModule
  ],
  templateUrl: './reports.component.html',
  styleUrl: './reports.component.sass'
})
export class ReportsComponent implements OnInit {
  reports = signal<Report[]>([]);
  filteredReports = signal<Report[]>([]);
  displayedColumns: string[] = ['title', 'category', 'amount', 'date', 'status'];
  statusFilter = 'all';
  searchTerm = '';

  constructor(private apiService: ApiService) {}

  ngOnInit(): void {
    this.loadReports();
  }

  loadReports(): void {
    this.apiService.getReports().subscribe({
      next: (reports) => {
        this.reports.set(reports);
        this.applyFilters();
      }
    });
  }

  applyFilters(): void {
    let filtered = [...this.reports()];

    // Status filter
    if (this.statusFilter !== 'all') {
      filtered = filtered.filter(r => r.status === this.statusFilter);
    }

    // Search filter
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(
        r =>
          r.title.toLowerCase().includes(term) ||
          r.category.toLowerCase().includes(term)
      );
    }

    this.filteredReports.set(filtered);
  }

  exportToCSV(): void {
    const data = this.filteredReports();
    const headers = ['Title', 'Category', 'Amount', 'Date', 'Status'];
    const rows = data.map(r => [
      r.title,
      r.category,
      r.amount.toString(),
      r.date.toLocaleDateString(),
      r.status
    ]);

    const csvContent = [
      headers.join(','),
      ...rows.map(row => row.join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `reports-${new Date().toISOString()}.csv`;
    link.click();
    window.URL.revokeObjectURL(url);
  }
}


