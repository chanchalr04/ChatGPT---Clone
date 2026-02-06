import { getAdminOverview } from "../../application/usecases/getAdminOverview.js";

export const createAdminController = ({ userRepository, doctorRepository, appointmentRepository }) => ({
  overview: async (req, res, next) => {
    try {
      const overview = await getAdminOverview({
        userRepository,
        doctorRepository,
        appointmentRepository
      });
      return res.json(overview);
    } catch (error) {
      return next(error);
    }
  }
});
