export class Appointment {
  constructor({ id, patientId, doctorId, date, reason, status }) {
    this.id = id;
    this.patientId = patientId;
    this.doctorId = doctorId;
    this.date = date;
    this.reason = reason;
    this.status = status;
  }
}
