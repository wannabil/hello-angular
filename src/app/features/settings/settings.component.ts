import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatTabsModule } from '@angular/material/tabs';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { ThemeService } from '../../core/services/theme.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatTabsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatSlideToggleModule,
    MatSnackBarModule
  ],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.sass'
})
export class SettingsComponent implements OnInit {
  generalForm: FormGroup;
  notificationsForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    public themeService: ThemeService,
    public authService: AuthService,
    private snackBar: MatSnackBar
  ) {
    this.generalForm = this.fb.group({
      language: ['en', Validators.required],
      timezone: ['UTC', Validators.required],
      dateFormat: ['MM/DD/YYYY', Validators.required]
    });

    this.notificationsForm = this.fb.group({
      emailNotifications: [true],
      pushNotifications: [false],
      weeklyReport: [true]
    });
  }

  ngOnInit(): void {
    // Load saved settings if any
  }

  onThemeToggle(): void {
    this.themeService.toggleTheme();
  }

  saveGeneralSettings(): void {
    if (this.generalForm.valid) {
      // In a real app, save to backend
      this.snackBar.open('Settings saved successfully', 'Close', { duration: 3000 });
    }
  }

  saveNotificationSettings(): void {
    if (this.notificationsForm.valid) {
      // In a real app, save to backend
      this.snackBar.open('Notification settings saved', 'Close', { duration: 3000 });
    }
  }
}


