import { Component, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { trigger, state, style, transition, animate } from '@angular/animations';

// Feature 4: Services & Dependency Injection
import { DataService } from './data.service';

interface Feature {
  id: number;
  name: string;
  description: string;
  category: string;
}

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './landing.component.html',
  styleUrl: './landing.component.sass',
  animations: [
    // Feature 9: Animations
    trigger('fadeIn', [
      state('in', style({ opacity: 1, transform: 'translateY(0)' })),
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('500ms ease-in')
      ])
    ]),
    trigger('slideIn', [
      transition(':enter', [
        style({ transform: 'translateX(-100%)' }),
        animate('300ms ease-out')
      ])
    ])
  ]
})
export class LandingComponent {
  // Feature 10: Signals (Modern Reactive State)
  count = signal(0);
  selectedCategory = signal<string>('all');
  
  // Computed signals
  countMessage = computed(() => `Count: ${this.count()}`);
  filteredFeatures = computed(() => {
    const category = this.selectedCategory();
    if (category === 'all') return this.features;
    return this.features.filter(f => f.category === category);
  });

  // Feature 3: Data Binding
  title = 'Angular Top 10 Features Showcase';
  userName = 'Angular Developer';
  isVisible = true;
  selectedFeature: Feature | null = null;

  // Feature 2: Directives - *ngFor data
  features: Feature[] = [
    { id: 1, name: 'Components', description: 'Reusable building blocks of Angular applications', category: 'core' },
    { id: 2, name: 'Directives', description: '*ngIf, *ngFor, *ngSwitch for template manipulation', category: 'core' },
    { id: 3, name: 'Data Binding', description: 'Interpolation, property, event, and two-way binding', category: 'core' },
    { id: 4, name: 'Services & DI', description: 'Dependency injection for shared logic and state', category: 'core' },
    { id: 5, name: 'Routing', description: 'Client-side navigation and route management', category: 'advanced' },
    { id: 6, name: 'Forms', description: 'Reactive and template-driven form handling', category: 'advanced' },
    { id: 7, name: 'HTTP Client', description: 'Making API calls and handling responses', category: 'advanced' },
    { id: 8, name: 'Pipes', description: 'Data transformation and formatting', category: 'core' },
    { id: 9, name: 'Animations', description: 'Smooth transitions and animations', category: 'advanced' },
    { id: 10, name: 'Signals', description: 'Modern reactive state management', category: 'advanced' }
  ];

  categories = ['all', 'core', 'advanced'];

  // Feature 6: Reactive Forms
  userForm: FormGroup;

  // Feature 8: Pipes - sample data
  currentDate = new Date();
  price = 99.99;
  message = 'hello angular';

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private dataService: DataService // Feature 4: Dependency Injection
  ) {
    this.userForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      age: [0, [Validators.required, Validators.min(18)]]
    });

    // Feature 10: Signals - Effect
    effect(() => {
      console.log('Count changed:', this.count());
    });
  }

  // Feature 3: Event Binding
  incrementCount() {
    this.count.update(value => value + 1);
  }

  decrementCount() {
    this.count.update(value => value - 1);
  }

  toggleVisibility() {
    this.isVisible = !this.isVisible;
  }

  selectFeature(feature: Feature) {
    this.selectedFeature = feature;
  }

  filterByCategory(category: string) {
    this.selectedCategory.set(category);
  }

  // Feature 6: Forms - Submit handler
  onSubmit() {
    if (this.userForm.valid) {
      console.log('Form submitted:', this.userForm.value);
      alert(`Form submitted! Name: ${this.userForm.value.name}`);
    } else {
      this.userForm.markAllAsTouched();
    }
  }

  // Feature 7: HTTP Client
  fetchData() {
    this.dataService.getData().subscribe({
      next: (data) => {
        console.log('Data received:', data);
        alert('Data fetched successfully! Check console.');
      },
      error: (error) => {
        console.error('Error fetching data:', error);
        alert('Error fetching data. Check console.');
      }
    });
  }

  // Feature 2: Directives - *ngSwitch example
  getFeatureType(id: number): string {
    if (id <= 4) return 'core';
    if (id <= 7) return 'advanced';
    return 'expert';
  }

  // TrackBy function for *ngFor performance
  trackByFeatureId(index: number, item: Feature): number {
    return item.id;
  }
}

