import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    date: { type: Date, required: true },
    reason: { type: String, required: true },
    status: { type: String, enum: ["scheduled", "completed", "cancelled"], default: "scheduled" }
  },
  { timestamps: true }
);

const AppointmentModel =
  mongoose.models.Appointment || mongoose.model("Appointment", appointmentSchema);

export class AppointmentRepositoryMongo {
  async create(payload) {
    return AppointmentModel.create(payload);
  }

  async listByPatient(patientId) {
    return AppointmentModel.find({ patientId }).populate("doctorId").sort({ date: -1 });
  }

  async listAll() {
    return AppointmentModel.find().populate("doctorId patientId").sort({ date: -1 });
  }

  async countAll() {
    return AppointmentModel.countDocuments();
  }
}
