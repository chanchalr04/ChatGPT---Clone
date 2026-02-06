export const listDoctors = async ({ doctorRepository }) => {
  return doctorRepository.list();
};
