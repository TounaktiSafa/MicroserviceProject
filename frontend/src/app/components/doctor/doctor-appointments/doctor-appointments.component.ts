import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { AppointmentService } from '../../../services/appointment.service';
import { Appointment } from '../../../services/appointment.service';

@Component({
  selector: 'app-doctor-appointments',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div class="container">
      <h1>My Appointments</h1>
      <div class="card" *ngIf="appointments.length === 0">
        <p>No appointments yet.</p>
      </div>
      <div *ngFor="let appointment of appointments" class="card">
        <h3>Appointment #{{ appointment.id }}</h3>
        <p><strong>Date & Time:</strong> {{ formatDate(appointment.appointmentDateTime) }}</p>
        <p><strong>Reason:</strong> {{ appointment.reason || 'N/A' }}</p>
        <p><strong>Status:</strong> 
          <span class="badge" [ngClass]="'badge-' + appointment.status?.toLowerCase()">
            {{ appointment.status }}
          </span>
        </p>
        <div *ngIf="appointment.status === 'PENDING'">
          <button (click)="acceptAppointment(appointment.id!)" class="btn btn-success" style="margin-right: 10px;">
            Accept
          </button>
          <button (click)="declineAppointment(appointment.id!)" class="btn btn-danger">
            Decline
          </button>
        </div>
        <div *ngIf="appointment.status === 'ACCEPTED'">
          <a [routerLink]="['/doctor/create-prescription', appointment.id]" class="btn btn-primary">
            Create Prescription
          </a>
        </div>
      </div>
    </div>
  `
})
export class DoctorAppointmentsComponent implements OnInit {
  user: any = null;
  appointments: Appointment[] = [];
  error: string = '';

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
          this.appointments = data;
        },
        error: (err) => {
          console.error('Error loading appointments:', err);
          this.error = 'Failed to load appointments';
        }
      });
    }
  }

  acceptAppointment(appointmentId: number): void {
    if (this.user?.userId) {
      this.appointmentService.acceptAppointment(appointmentId, this.user.userId).subscribe({
        next: () => {
          this.loadAppointments();
        },
        error: () => {
          this.error = 'Failed to accept appointment';
        }
      });
    }
  }

  declineAppointment(appointmentId: number): void {
    if (this.user?.userId) {
      this.appointmentService.declineAppointment(appointmentId, this.user.userId).subscribe({
        next: () => {
          this.loadAppointments();
        },
        error: () => {
          this.error = 'Failed to decline appointment';
        }
      });
    }
  }

  formatDate(dateString: string): string {
    return new Date(dateString).toLocaleString();
  }
}

