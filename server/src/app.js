import express from "express";
import cors from "cors";
import { createAuthController } from "./presentation/controllers/authController.js";
import { createDoctorController } from "./presentation/controllers/doctorController.js";
import { createAppointmentController } from "./presentation/controllers/appointmentController.js";
import { createPatientRecordController } from "./presentation/controllers/patientRecordController.js";
import { createAdminController } from "./presentation/controllers/adminController.js";
import { createAuthRoutes } from "./presentation/routes/authRoutes.js";
import { createDoctorRoutes } from "./presentation/routes/doctorRoutes.js";
import { createAppointmentRoutes } from "./presentation/routes/appointmentRoutes.js";
import { createPatientRecordRoutes } from "./presentation/routes/patientRecordRoutes.js";
import { createAdminRoutes } from "./presentation/routes/adminRoutes.js";
import { errorMiddleware } from "./middleware/errorMiddleware.js";
import { UserRepositoryMongo } from "./infrastructure/repositories/mongodb/UserRepositoryMongo.js";
import { DoctorRepositoryMongo } from "./infrastructure/repositories/mongodb/DoctorRepositoryMongo.js";
import { AppointmentRepositoryMongo } from "./infrastructure/repositories/mongodb/AppointmentRepositoryMongo.js";
import { PatientRecordRepositoryMongo } from "./infrastructure/repositories/mongodb/PatientRecordRepositoryMongo.js";

export const createApp = () => {
  const app = express();

  app.use(cors());
  app.use(express.json());

  const userRepository = new UserRepositoryMongo();
  const doctorRepository = new DoctorRepositoryMongo();
  const appointmentRepository = new AppointmentRepositoryMongo();
  const patientRecordRepository = new PatientRecordRepositoryMongo();

  const authController = createAuthController({ userRepository });
  const doctorController = createDoctorController({ doctorRepository });
  const appointmentController = createAppointmentController({ appointmentRepository });
  const patientRecordController = createPatientRecordController({ patientRecordRepository });
  const adminController = createAdminController({
    userRepository,
    doctorRepository,
    appointmentRepository
  });

  app.get("/health", (req, res) => res.json({ status: "ok" }));

  app.use("/api/auth", createAuthRoutes(authController));
  app.use("/api/doctors", createDoctorRoutes(doctorController));
  app.use("/api/appointments", createAppointmentRoutes(appointmentController));
  app.use("/api/records", createPatientRecordRoutes(patientRecordController));
  app.use("/api/admin", createAdminRoutes(adminController));

  app.use(errorMiddleware);

  return app;
};
