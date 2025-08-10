import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { UpdateUserDto, UpdateUserDtoAdmin } from './dto/user.dto';
import { JwtPayload } from 'src/auth/interface/auth.interface';

@Injectable()
export class UserService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.user.findMany();
  }

  getProfile(id: number) {
    return this.prisma.user.findUnique({ where: { id } });
  }

  async updateProfile(user: JwtPayload, payload: UpdateUserDto) {
    if ('role' in payload) {
      delete payload.role;
    }

    return this.prisma.user.update({
      where: { id: user.id },
      data: { ...payload },
    });
  }

  async updateUser(id: number, payload: UpdateUserDtoAdmin) {
    const isExist = await this.prisma.user.findUnique({
      where: { id },
    });

    if (!isExist) {
      throw new HttpException('User not found', HttpStatus.NOT_FOUND);
    }

    return this.prisma.user.update({
      where: { id },
      data: {
        ...payload,
      },
    });
  }
}
