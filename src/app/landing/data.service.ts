import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

// Feature 4: Services & Dependency Injection
@Injectable({
  providedIn: 'root'
})
export class DataService {
  constructor(private http: HttpClient) {}

  // Feature 7: HTTP Client
  // Simulating an API call - in real app, this would be a real endpoint
  getData(): Observable<any> {
    // Using a mock API endpoint for demonstration
    // In production, replace with actual API URL
    return of({
      message: 'Data fetched successfully!',
      timestamp: new Date().toISOString(),
      data: [
        { id: 1, name: 'Angular', version: '20.3.0' },
        { id: 2, name: 'TypeScript', version: '5.9.2' },
        { id: 3, name: 'RxJS', version: '7.8.0' }
      ]
    }).pipe(delay(500)); // Simulate network delay
  }
}


