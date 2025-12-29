import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="container">
      <div class="card" style="max-width: 500px; margin: 50px auto;">
        <h2>Register</h2>
        <div *ngIf="error" class="alert alert-error">{{ error }}</div>
        <div *ngIf="success" class="alert alert-success">{{ success }}</div>
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Role</label>
            <select [(ngModel)]="role" name="role" required>
              <option value="PATIENT">Patient</option>
              <option value="DOCTOR">Doctor</option>
            </select>
          </div>
          <div class="form-group">
            <label>Username</label>
            <input type="text" [(ngModel)]="username" name="username" required>
          </div>
          <div class="form-group">
            <label>Email</label>
            <input type="email" [(ngModel)]="email" name="email" required>
          </div>
          <div class="form-group">
            <label>Password</label>
            <input type="password" [(ngModel)]="password" name="password" required minlength="6">
          </div>
          <div class="form-group">
            <label>First Name</label>
            <input type="text" [(ngModel)]="firstName" name="firstName">
          </div>
          <div class="form-group">
            <label>Last Name</label>
            <input type="text" [(ngModel)]="lastName" name="lastName">
          </div>
          <div class="form-group" *ngIf="role === 'DOCTOR'">
            <label>Specialization</label>
            <input type="text" [(ngModel)]="specialization" name="specialization">
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="loading">
            {{ loading ? 'Registering...' : 'Register' }}
          </button>
        </form>
        <p style="margin-top: 16px;">
          Already have an account? <a routerLink="/login">Login here</a>
        </p>
      </div>
    </div>
  `
})
export class RegisterComponent {
  role: 'PATIENT' | 'DOCTOR' = 'PATIENT';
  username = '';
  email = '';
  password = '';
  firstName = '';
  lastName = '';
  specialization = '';
  error = '';
  success = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(): void {
    this.error = '';
    this.success = '';
    this.loading = true;

    const userData: any = {
      role: this.role,
      username: this.username,
      email: this.email,
      password: this.password,
      firstName: this.firstName,
      lastName: this.lastName
    };

    if (this.role === 'DOCTOR') {
      userData.specialization = this.specialization;
    }

    this.authService.register(userData).subscribe({
      next: () => {
        this.success = 'Registration successful! Redirecting...';
        setTimeout(() => {
          const user = this.authService.getCurrentUser();
          if (user?.role === 'PATIENT') {
            this.router.navigate(['/patient/dashboard']);
          } else if (user?.role === 'DOCTOR') {
            this.router.navigate(['/doctor/dashboard']);
          }
        }, 1500);
        this.loading = false;
      },
      error: (err) => {
        this.loading = false;
        if (err.error) {
          // Handle validation errors
          if (err.error.password) {
            this.error = `Password: ${err.error.password}`;
          } else if (err.error.username) {
            this.error = `Username: ${err.error.username}`;
          } else if (err.error.email) {
            this.error = `Email: ${err.error.email}`;
          } else if (err.error.error) {
            this.error = err.error.error;
          } else {
            // Handle multiple validation errors
            const errors = Object.keys(err.error).map(key => `${key}: ${err.error[key]}`).join(', ');
            this.error = errors || 'Registration failed. Please check your input.';
          }
        } else {
          this.error = 'Registration failed. Please try again.';
        }
      }
    });
  }
}

