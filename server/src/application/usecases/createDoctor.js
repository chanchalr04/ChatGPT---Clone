export const createDoctor = async ({ doctorRepository }, payload) => {
  return doctorRepository.create(payload);
};
