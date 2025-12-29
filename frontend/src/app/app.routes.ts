import { Routes } from '@angular/router';
import { LoginComponent } from './components/auth/login/login.component';
import { RegisterComponent } from './components/auth/register/register.component';
import { PatientDashboardComponent } from './components/patient/patient-dashboard/patient-dashboard.component';
import { DoctorDashboardComponent } from './components/doctor/doctor-dashboard/doctor-dashboard.component';
import { BookAppointmentComponent } from './components/patient/book-appointment/book-appointment.component';
import { PatientPrescriptionsComponent } from './components/patient/patient-prescriptions/patient-prescriptions.component';
import { DoctorAppointmentsComponent } from './components/doctor/doctor-appointments/doctor-appointments.component';
import { CreatePrescriptionComponent } from './components/doctor/create-prescription/create-prescription.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'patient/dashboard', component: PatientDashboardComponent },
  { path: 'patient/book-appointment', component: BookAppointmentComponent },
  { path: 'patient/prescriptions', component: PatientPrescriptionsComponent },
  { path: 'doctor/dashboard', component: DoctorDashboardComponent },
  { path: 'doctor/appointments', component: DoctorAppointmentsComponent },
  { path: 'doctor/create-prescription/:appointmentId', component: CreatePrescriptionComponent }
];

