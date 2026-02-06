import { createAppointment } from "../../application/usecases/createAppointment.js";
import { listAppointmentsForPatient } from "../../application/usecases/listAppointmentsForPatient.js";
import { listAllAppointments } from "../../application/usecases/listAllAppointments.js";

export const createAppointmentController = ({ appointmentRepository }) => ({
  create: async (req, res, next) => {
    try {
      const appointment = await createAppointment(
        { appointmentRepository },
        { ...req.body, patientId: req.user.sub }
      );
      return res.status(201).json(appointment);
    } catch (error) {
      return next(error);
    }
  },
  listForPatient: async (req, res, next) => {
    try {
      const appointments = await listAppointmentsForPatient(
        { appointmentRepository },
        req.user.sub
      );
      return res.json(appointments);
    } catch (error) {
      return next(error);
    }
  },
  listAll: async (req, res, next) => {
    try {
      const appointments = await listAllAppointments({ appointmentRepository });
      return res.json(appointments);
    } catch (error) {
      return next(error);
    }
  }
});
