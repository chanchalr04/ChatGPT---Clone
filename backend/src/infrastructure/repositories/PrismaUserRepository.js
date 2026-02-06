import { UserRepository } from "../../domain/repositories/UserRepository.js";
import { prisma } from "../db/prismaClient.js";

export class PrismaUserRepository extends UserRepository {
  async create({ name, email, password }) {
    return prisma.user.create({
      data: { name, email, password },
    });
  }

  async findByEmail(email) {
    return prisma.user.findUnique({
      where: { email },
    });
  }

  async findById(id) {
    return prisma.user.findUnique({
      where: { id },
    });
  }
}
