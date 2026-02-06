export class PatientRecord {
  constructor({ id, patientId, notes, medications, allergies, updatedAt }) {
    this.id = id;
    this.patientId = patientId;
    this.notes = notes;
    this.medications = medications;
    this.allergies = allergies;
    this.updatedAt = updatedAt;
  }
}
