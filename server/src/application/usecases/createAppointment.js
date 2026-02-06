export const createAppointment = async ({ appointmentRepository }, payload) => {
  return appointmentRepository.create(payload);
};
