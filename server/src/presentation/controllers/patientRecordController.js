import { upsertPatientRecord } from "../../application/usecases/upsertPatientRecord.js";
import { getPatientRecord } from "../../application/usecases/getPatientRecord.js";

export const createPatientRecordController = ({ patientRecordRepository }) => ({
  upsert: async (req, res, next) => {
    try {
      const record = await upsertPatientRecord(
        { patientRecordRepository },
        { ...req.body, patientId: req.user.sub }
      );
      return res.status(201).json(record);
    } catch (error) {
      return next(error);
    }
  },
  get: async (req, res, next) => {
    try {
      const record = await getPatientRecord({ patientRecordRepository }, req.user.sub);
      if (!record) {
        return res.status(404).json({ message: "Record not found." });
      }
      return res.json(record);
    } catch (error) {
      return next(error);
    }
  }
});
