import { registerUser } from "../../application/usecases/registerUser.js";
import { loginUser } from "../../application/usecases/loginUser.js";
import { createToken } from "../../application/services/tokenService.js";

export const createAuthController = ({ userRepository }) => ({
  signup: async (req, res, next) => {
    try {
      const user = await registerUser({ userRepository }, req.body);
      const token = createToken({ id: user._id, role: user.role, name: user.name, email: user.email });
      return res.status(201).json({
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role }
      });
    } catch (error) {
      return next(error);
    }
  },
  login: async (req, res, next) => {
    try {
      const user = await loginUser({ userRepository }, req.body);
      const token = createToken({ id: user._id, role: user.role, name: user.name, email: user.email });
      return res.json({
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role }
      });
    } catch (error) {
      return next(error);
    }
  }
});
