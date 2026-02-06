import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["admin", "doctor", "patient"], default: "patient" }
  },
  { timestamps: true }
);

const UserModel = mongoose.models.User || mongoose.model("User", userSchema);

export class UserRepositoryMongo {
  async create({ name, email, password, role }) {
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await UserModel.create({ name, email, passwordHash, role });
    return user;
  }

  async findByEmail(email) {
    return UserModel.findOne({ email });
  }

  async findById(id) {
    return UserModel.findById(id);
  }

  async countAll() {
    return UserModel.countDocuments();
  }

  async countByRole(role) {
    return UserModel.countDocuments({ role });
  }
}
