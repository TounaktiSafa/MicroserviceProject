import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { AppointmentService } from '../../../services/appointment.service';

@Component({
  selector: 'app-book-appointment',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h1>Book Appointment</h1>
      <div class="card">
        <div *ngIf="error" class="alert alert-error">{{ error }}</div>
        <div *ngIf="success" class="alert alert-success">{{ success }}</div>
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Doctor ID</label>
            <input type="number" [(ngModel)]="doctorId" name="doctorId" required>
            <small>Enter the ID of the doctor you want to book with</small>
          </div>
          <div class="form-group">
            <label>Appointment Date & Time</label>
            <input type="datetime-local" [(ngModel)]="appointmentDateTime" name="appointmentDateTime" required>
          </div>
          <div class="form-group">
            <label>Reason</label>
            <textarea [(ngModel)]="reason" name="reason" placeholder="Brief reason for the appointment"></textarea>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="loading">
            {{ loading ? 'Booking...' : 'Book Appointment' }}
          </button>
        </form>
      </div>
    </div>
  `
})
export class BookAppointmentComponent implements OnInit {
  user: any = null;
  doctorId: number = 0;
  appointmentDateTime: string = '';
  reason: string = '';
  error: string = '';
  success: string = '';
  loading: boolean = false;

  constructor(
    private authService: AuthService,
    private appointmentService: AppointmentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
    if (!this.user || !this.authService.isPatient()) {
      this.router.navigate(['/login']);
    }
  }

  onSubmit(): void {
    this.error = '';
    this.success = '';
    this.loading = true;

    const appointment = {
      patientId: this.user.userId,
      doctorId: this.doctorId,
      appointmentDateTime: this.appointmentDateTime,
      reason: this.reason
    };

    this.appointmentService.createAppointment(appointment).subscribe({
      next: () => {
        this.success = 'Appointment booked successfully!';
        this.loading = false;
        setTimeout(() => {
          this.router.navigate(['/patient/dashboard']);
        }, 2000);
      },
      error: () => {
        this.error = 'Failed to book appointment. Please try again.';
        this.loading = false;
      }
    });
  }
}

