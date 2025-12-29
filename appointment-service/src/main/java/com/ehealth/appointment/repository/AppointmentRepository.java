package com.ehealth.appointment.repository;

import com.ehealth.appointment.model.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
    List<Appointment> findByPatientId(Long patientId);
    List<Appointment> findByDoctorId(Long doctorId);
    List<Appointment> findByPatientIdAndStatus(Long patientId, com.ehealth.appointment.model.AppointmentStatus status);
    List<Appointment> findByDoctorIdAndStatus(Long doctorId, com.ehealth.appointment.model.AppointmentStatus status);
}

