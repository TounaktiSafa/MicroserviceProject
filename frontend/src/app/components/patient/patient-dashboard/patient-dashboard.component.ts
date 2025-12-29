import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { AppointmentService } from '../../../services/appointment.service';
import { Appointment } from '../../../services/appointment.service';

@Component({
  selector: 'app-patient-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container">
      <h1>Patient Dashboard</h1>
      <div class="card">
        <h2>Welcome, {{ user?.firstName || user?.username }}!</h2>
        <p>Manage your appointments and view your prescriptions.</p>
      </div>
      <div class="card">
        <h2>Recent Appointments</h2>
        <div *ngIf="appointments.length === 0">
          <p>No appointments yet. <a routerLink="/patient/book-appointment">Book your first appointment</a></p>
        </div>
        <table *ngIf="appointments.length > 0" class="table">
          <thead>
            <tr>
              <th>Date & Time</th>
              <th>Reason</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let appointment of appointments">
              <td>{{ formatDate(appointment.appointmentDateTime) }}</td>
              <td>{{ appointment.reason || 'N/A' }}</td>
              <td>
                <span class="badge" [ngClass]="'badge-' + appointment.status?.toLowerCase()">
                  {{ appointment.status }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class PatientDashboardComponent implements OnInit {
  user: any = null;
  appointments: Appointment[] = [];

  constructor(
    private authService: AuthService,
    private appointmentService: AppointmentService
  ) {}

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
    if (this.user) {
      this.loadAppointments();
    }
  }

  loadAppointments(): void {
    if (this.user?.userId) {
      this.appointmentService.getPatientAppointments(this.user.userId).subscribe({
        next: (data) => {
          this.appointments = data.slice(0, 5); // Show last 5
        },
        error: (err) => console.error('Error loading appointments:', err)
      });
    }
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleString();
  }
}

