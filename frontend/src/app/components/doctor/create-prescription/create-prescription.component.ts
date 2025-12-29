import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { PrescriptionService, Medication } from '../../../services/prescription.service';
import { AppointmentService, Appointment } from '../../../services/appointment.service';

@Component({
  selector: 'app-create-prescription',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="container">
      <h1>Create Prescription</h1>
      <div class="card">
        <div *ngIf="error" class="alert alert-error">{{ error }}</div>
        <div *ngIf="success" class="alert alert-success">{{ success }}</div>
        <form (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Diagnosis</label>
            <textarea [(ngModel)]="diagnosis" name="diagnosis" placeholder="Enter diagnosis"></textarea>
          </div>
          <div class="form-group">
            <label>Notes</label>
            <textarea [(ngModel)]="notes" name="notes" placeholder="Additional notes"></textarea>
          </div>
          <div>
            <h3>Medications</h3>
            <div *ngFor="let medication of medications; let i = index" class="card" style="margin-bottom: 16px;">
              <h4>Medication {{ i + 1 }}</h4>
              <div class="form-group">
                <label>Name *</label>
                <input type="text" [(ngModel)]="medication.name" name="medName{{i}}" required>
              </div>
              <div class="form-group">
                <label>Dosage</label>
                <input type="text" [(ngModel)]="medication.dosage" name="medDosage{{i}}">
              </div>
              <div class="form-group">
                <label>Frequency</label>
                <input type="text" [(ngModel)]="medication.frequency" name="medFrequency{{i}}" placeholder="e.g., 2 times daily">
              </div>
              <div class="form-group">
                <label>Duration</label>
                <input type="text" [(ngModel)]="medication.duration" name="medDuration{{i}}" placeholder="e.g., 7 days">
              </div>
              <div class="form-group">
                <label>Instructions</label>
                <textarea [(ngModel)]="medication.instructions" name="medInstructions{{i}}"></textarea>
              </div>
              <button type="button" (click)="removeMedication(i)" class="btn btn-danger">Remove</button>
            </div>
            <button type="button" (click)="addMedication()" class="btn btn-secondary">Add Medication</button>
          </div>
          <button type="submit" class="btn btn-primary" [disabled]="loading" style="margin-top: 20px;">
            {{ loading ? 'Creating...' : 'Create Prescription' }}
          </button>
        </form>
      </div>
    </div>
  `
})
export class CreatePrescriptionComponent implements OnInit {
  user: any = null;
  appointmentId: number = 0;
  appointment: Appointment | null = null;
  diagnosis: string = '';
  notes: string = '';
  medications: Medication[] = [];
  error: string = '';
  success: string = '';
  loading: boolean = false;

  constructor(
    private authService: AuthService,
    private prescriptionService: PrescriptionService,
    private appointmentService: AppointmentService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
    this.appointmentId = Number(this.route.snapshot.paramMap.get('appointmentId'));
    
    if (!this.user || !this.authService.isDoctor()) {
      this.router.navigate(['/login']);
      return;
    }

    this.loadAppointment();
    this.addMedication(); // Add one medication by default
  }

  loadAppointment(): void {
    if (this.appointmentId) {
      this.appointmentService.getAppointmentById(this.appointmentId).subscribe({
        next: (data) => {
          this.appointment = data;
        },
        error: (err) => {
          console.error('Error loading appointment:', err);
          this.error = 'Failed to load appointment details';
        }
      });
    }
  }

  addMedication(): void {
    this.medications.push({
      name: '',
      dosage: '',
      frequency: '',
      duration: '',
      instructions: ''
    });
  }

  removeMedication(index: number): void {
    this.medications.splice(index, 1);
  }

  onSubmit(): void {
    this.error = '';
    this.success = '';
    
    if (this.medications.length === 0 || this.medications.some(m => !m.name)) {
      this.error = 'Please add at least one medication with a name';
      return;
    }

    this.loading = true;

    if (!this.appointment || !this.appointment.patientId) {
      this.error = 'Appointment details not loaded. Please wait...';
      return;
    }

    const prescription = {
      patientId: this.appointment.patientId,
      doctorId: this.user.userId,
      appointmentId: this.appointmentId,
      diagnosis: this.diagnosis,
      notes: this.notes,
      medications: this.medications.filter(m => m.name.trim() !== '')
    };

    this.prescriptionService.createPrescription(prescription).subscribe({
      next: () => {
        this.success = 'Prescription created successfully!';
        this.loading = false;
        setTimeout(() => {
          this.router.navigate(['/doctor/dashboard']);
        }, 2000);
      },
      error: () => {
        this.error = 'Failed to create prescription. Please try again.';
        this.loading = false;
      }
    });
  }
}

