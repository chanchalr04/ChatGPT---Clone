import { registerSchema, loginSchema } from "../../../application/validators/userSchemas.js";
import { RegisterUser } from "../../../application/usecases/RegisterUser.js";
import { LoginUser } from "../../../application/usecases/LoginUser.js";
import { GetProfile } from "../../../application/usecases/GetProfile.js";
import { PrismaUserRepository } from "../../../infrastructure/repositories/PrismaUserRepository.js";

const userRepository = new PrismaUserRepository();

export const register = async (req, res, next) => {
  try {
    const payload = registerSchema.parse(req.body);
    const usecase = new RegisterUser(userRepository);
    const user = await usecase.execute(payload);
    res.status(201).json({ id: user.id, email: user.email, name: user.name });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const payload = loginSchema.parse(req.body);
    const usecase = new LoginUser(userRepository);
    const result = await usecase.execute(payload);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};

export const profile = async (req, res, next) => {
  try {
    const usecase = new GetProfile(userRepository);
    const result = await usecase.execute(req.user.id);
    res.status(200).json(result);
  } catch (error) {
    next(error);
  }
};
