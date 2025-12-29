import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { AppointmentService } from '../../../services/appointment.service';
import { Appointment } from '../../../services/appointment.service';

@Component({
  selector: 'app-doctor-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container">
      <h1>Doctor Dashboard</h1>
      <div class="card">
        <h2>Welcome, Dr. {{ user?.firstName || user?.lastName || user?.username }}!</h2>
        <p>Manage your appointments and create prescriptions.</p>
      </div>
      <div class="card">
        <h2>Pending Appointments</h2>
        <div *ngIf="pendingAppointments.length === 0">
          <p>No pending appointments.</p>
        </div>
        <table *ngIf="pendingAppointments.length > 0" class="table">
          <thead>
            <tr>
              <th>Date & Time</th>
              <th>Reason</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let appointment of pendingAppointments">
              <td>{{ formatDate(appointment.appointmentDateTime) }}</td>
              <td>{{ appointment.reason || 'N/A' }}</td>
              <td>
                <span class="badge badge-pending">{{ appointment.status }}</span>
              </td>
              <td>
                <a [routerLink]="['/doctor/create-prescription', appointment.id]" 
                   class="btn btn-primary" 
                   *ngIf="appointment.status === 'ACCEPTED'">
                  Create Prescription
                </a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `
})
export class DoctorDashboardComponent implements OnInit {
  user: any = null;
  pendingAppointments: Appointment[] = [];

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
      this.appointmentService.getDoctorAppointments(this.user.userId).subscribe({
        next: (data) => {
          this.pendingAppointments = data.filter(apt => apt.status === 'PENDING' || apt.status === 'ACCEPTED');
        },
        error: (err) => console.error('Error loading appointments:', err)
      });
    }
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleString();
  }
}

