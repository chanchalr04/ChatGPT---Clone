export const upsertPatientRecord = async ({ patientRecordRepository }, payload) => {
  return patientRecordRepository.upsert(payload);
};
