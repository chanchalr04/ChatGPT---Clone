export const listAppointmentsForPatient = async ({ appointmentRepository }, patientId) => {
  return appointmentRepository.listByPatient(patientId);
};
