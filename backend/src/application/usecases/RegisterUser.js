import bcrypt from "bcryptjs";
import { User } from "../../domain/entities/User.js";

export class RegisterUser {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async execute({ name, email, password }) {
    const existing = await this.userRepository.findByEmail(email);
    if (existing) {
      const error = new Error("Email already registered");
      error.statusCode = 409;
      throw error;
    }

    // Hashing passwords ensures we never store raw credentials in the database.
    const hashedPassword = await bcrypt.hash(password, 12);
    const created = await this.userRepository.create({
      name,
      email,
      password: hashedPassword,
    });

    return new User(created);
  }
}
