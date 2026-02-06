import mongoose from "mongoose";

const doctorSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    specialty: { type: String, required: true },
    department: { type: String, required: true },
    availability: [{ day: String, slots: [String] }]
  },
  { timestamps: true }
);

const DoctorModel = mongoose.models.Doctor || mongoose.model("Doctor", doctorSchema);

export class DoctorRepositoryMongo {
  async list() {
    return DoctorModel.find().sort({ name: 1 });
  }

  async create(payload) {
    return DoctorModel.create(payload);
  }

  async countAll() {
    return DoctorModel.countDocuments();
  }
}
