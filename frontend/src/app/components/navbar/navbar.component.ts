import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar">
      <div class="navbar-content">
        <div class="navbar-brand">E-Health System</div>
        <div class="navbar-nav">
          <ng-container *ngIf="authService.isAuthenticated()">
            <a *ngIf="authService.isPatient()" routerLink="/patient/dashboard" class="nav-link">Dashboard</a>
            <a *ngIf="authService.isPatient()" routerLink="/patient/book-appointment" class="nav-link">Book Appointment</a>
            <a *ngIf="authService.isPatient()" routerLink="/patient/prescriptions" class="nav-link">Prescriptions</a>
            <a *ngIf="authService.isDoctor()" routerLink="/doctor/dashboard" class="nav-link">Dashboard</a>
            <a *ngIf="authService.isDoctor()" routerLink="/doctor/appointments" class="nav-link">Appointments</a>
            <button (click)="logout()" class="btn btn-secondary">Logout</button>
          </ng-container>
          <ng-container *ngIf="!authService.isAuthenticated()">
            <a routerLink="/login" class="nav-link">Login</a>
            <a routerLink="/register" class="nav-link">Register</a>
          </ng-container>
        </div>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  constructor(public authService: AuthService) {}

  logout(): void {
    this.authService.logout();
    window.location.href = '/login';
  }
}

