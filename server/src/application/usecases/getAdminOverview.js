export const getAdminOverview = async ({ userRepository, doctorRepository, appointmentRepository }) => {
  const [totalUsers, totalDoctors, totalAppointments, totalPatients] = await Promise.all([
    userRepository.countAll(),
    doctorRepository.countAll(),
    appointmentRepository.countAll(),
    userRepository.countByRole("patient")
  ]);

  return {
    totalUsers,
    totalDoctors,
    totalAppointments,
    totalPatients
  };
};
