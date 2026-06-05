import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    const users = await this.prisma.user.findMany({
      select: { id: true, email: true, name: true, role: true, createdAt: true },
    });
    return { data: users, total: users.length, message: 'Users fetched' };
  }

  async promote(id: string) {
    const user = await this.prisma.user.findUnique({ where: { id } });
    if (!user) throw new NotFoundException('User not found');

    const updated = await this.prisma.user.update({
      where: { id },
      data: { role: 'ADMIN' },
      select: { id: true, email: true, name: true, role: true, createdAt: true },
    });
    return { data: updated, message: 'User promoted to ADMIN' };
  }
}
