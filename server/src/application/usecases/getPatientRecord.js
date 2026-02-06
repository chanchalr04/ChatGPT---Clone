export const getPatientRecord = async ({ patientRecordRepository }, patientId) => {
  return patientRecordRepository.findByPatientId(patientId);
};
