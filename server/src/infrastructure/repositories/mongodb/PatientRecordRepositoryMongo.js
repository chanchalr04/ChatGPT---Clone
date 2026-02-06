import mongoose from "mongoose";

const recordSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    notes: { type: String, default: "" },
    medications: [{ type: String }],
    allergies: [{ type: String }]
  },
  { timestamps: true }
);

const RecordModel = mongoose.models.PatientRecord || mongoose.model("PatientRecord", recordSchema);

export class PatientRecordRepositoryMongo {
  async upsert({ patientId, notes, medications, allergies }) {
    return RecordModel.findOneAndUpdate(
      { patientId },
      { notes, medications, allergies },
      { new: true, upsert: true }
    );
  }

  async findByPatientId(patientId) {
    return RecordModel.findOne({ patientId });
  }
}
