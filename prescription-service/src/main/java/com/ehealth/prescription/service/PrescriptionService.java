package com.ehealth.prescription.service;

import com.ehealth.prescription.dto.MedicationDto;
import com.ehealth.prescription.dto.PrescriptionRequest;
import com.ehealth.prescription.dto.PrescriptionResponse;
import com.ehealth.prescription.model.Medication;
import com.ehealth.prescription.model.Prescription;
import com.ehealth.prescription.repository.PrescriptionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class PrescriptionService {
    @Autowired
    private PrescriptionRepository prescriptionRepository;

    public PrescriptionResponse createPrescription(PrescriptionRequest request) {

        if (prescriptionRepository.findByAppointmentId(request.getAppointmentId()).isPresent()) {
            throw new RuntimeException("Prescription already exists for this appointment");
        }

        final Prescription prescription = new Prescription();
        prescription.setPatientId(request.getPatientId());
        prescription.setDoctorId(request.getDoctorId());
        prescription.setAppointmentId(request.getAppointmentId());
        prescription.setDiagnosis(request.getDiagnosis());
        prescription.setNotes(request.getNotes());

        if (request.getMedications() != null) {
            List<Medication> medications = request.getMedications().stream()
                    .map(dto -> {
                        Medication medication = new Medication();
                        medication.setName(dto.getName());
                        medication.setDosage(dto.getDosage());
                        medication.setFrequency(dto.getFrequency());
                        medication.setDuration(dto.getDuration());
                        medication.setInstructions(dto.getInstructions());
                        medication.setPrescription(prescription); // prescription is now final
                        return medication;
                    })
                    .collect(Collectors.toList());
            prescription.setMedications(medications);
        }

        Prescription savedPrescription = prescriptionRepository.save(prescription);
        return convertToResponse(savedPrescription);
    }
    public List<PrescriptionResponse> getPatientPrescriptions(Long patientId) {
        return prescriptionRepository.findByPatientId(patientId)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    public List<PrescriptionResponse> getDoctorPrescriptions(Long doctorId) {
        return prescriptionRepository.findByDoctorId(doctorId)
                .stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }

    public PrescriptionResponse getPrescriptionById(Long id) {
        Prescription prescription = prescriptionRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Prescription not found"));
        return convertToResponse(prescription);
    }

    private PrescriptionResponse convertToResponse(Prescription prescription) {
        PrescriptionResponse response = new PrescriptionResponse();
        response.setId(prescription.getId());
        response.setPatientId(prescription.getPatientId());
        response.setDoctorId(prescription.getDoctorId());
        response.setAppointmentId(prescription.getAppointmentId());
        response.setDiagnosis(prescription.getDiagnosis());
        response.setNotes(prescription.getNotes());
        response.setCreatedAt(prescription.getCreatedAt());
        response.setUpdatedAt(prescription.getUpdatedAt());

        if (prescription.getMedications() != null) {
            List<MedicationDto> medicationDtos = prescription.getMedications().stream()
                    .map(med -> {
                        MedicationDto dto = new MedicationDto();
                        dto.setName(med.getName());
                        dto.setDosage(med.getDosage());
                        dto.setFrequency(med.getFrequency());
                        dto.setDuration(med.getDuration());
                        dto.setInstructions(med.getInstructions());
                        return dto;
                    })
                    .collect(Collectors.toList());
            response.setMedications(medicationDtos);
        }

        return response;
    }
}

