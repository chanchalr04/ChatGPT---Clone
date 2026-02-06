export const listAllAppointments = async ({ appointmentRepository }) => {
  return appointmentRepository.listAll();
};
