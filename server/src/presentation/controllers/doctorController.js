import { listDoctors } from "../../application/usecases/listDoctors.js";
import { createDoctor } from "../../application/usecases/createDoctor.js";

export const createDoctorController = ({ doctorRepository }) => ({
  list: async (req, res, next) => {
    try {
      const doctors = await listDoctors({ doctorRepository });
      return res.json(doctors);
    } catch (error) {
      return next(error);
    }
  },
  create: async (req, res, next) => {
    try {
      const doctor = await createDoctor({ doctorRepository }, req.body);
      return res.status(201).json(doctor);
    } catch (error) {
      return next(error);
    }
  }
});
