import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../services/auth.service';
import { PrescriptionService, Prescription } from '../../../services/prescription.service';

@Component({
  selector: 'app-patient-prescriptions',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <h1>My Prescriptions</h1>
      <div class="card" *ngIf="prescriptions.length === 0">
        <p>No prescriptions available yet.</p>
      </div>
      <div *ngFor="let prescription of prescriptions" class="card">
        <h3>Prescription #{{ prescription.id }}</h3>
        <p><strong>Date:</strong> {{ formatDate(prescription.createdAt) }}</p>
        <p *ngIf="prescription.diagnosis"><strong>Diagnosis:</strong> {{ prescription.diagnosis }}</p>
        <p *ngIf="prescription.notes"><strong>Notes:</strong> {{ prescription.notes }}</p>
        <div *ngIf="prescription.medications && prescription.medications.length > 0">
          <h4>Medications:</h4>
          <table class="table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Dosage</th>
                <th>Frequency</th>
                <th>Duration</th>
                <th>Instructions</th>
              </tr>
            </thead>
            <tbody>
              <tr *ngFor="let med of prescription.medications">
                <td>{{ med.name }}</td>
                <td>{{ med.dosage || 'N/A' }}</td>
                <td>{{ med.frequency || 'N/A' }}</td>
                <td>{{ med.duration || 'N/A' }}</td>
                <td>{{ med.instructions || 'N/A' }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `
})
export class PatientPrescriptionsComponent implements OnInit {
  user: any = null;
  prescriptions: Prescription[] = [];

  constructor(
    private authService: AuthService,
    private prescriptionService: PrescriptionService
  ) {}

  ngOnInit(): void {
    this.user = this.authService.getCurrentUser();
    if (this.user) {
      this.loadPrescriptions();
    }
  }

  loadPrescriptions(): void {
    if (this.user?.userId) {
      this.prescriptionService.getPatientPrescriptions(this.user.userId).subscribe({
        next: (data) => {
          this.prescriptions = data;
        },
        error: (err) => console.error('Error loading prescriptions:', err)
      });
    }
  }

  formatDate(dateString: string | undefined): string {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString();
  }
}

