import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from 'src/prisma/prisma.service';
import { LoginDto, RegisterDto } from './dto/auth.dto';
import { compare, hash } from 'bcrypt';
import { JwtPayload } from './interface/auth.interface';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {}

  async create(data: RegisterDto) {
    const name = data.email.split('@')[0];
    const isExist = await this.prisma.user.findUnique({
      where: {
        email_provider: { email: data.email, provider: 'credentials' },
      },
    });

    if (isExist) {
      throw new HttpException(
        'User already Registered',
        HttpStatus.UNPROCESSABLE_ENTITY,
      );
    }

    data.password = await hash(data.password, 12);

    return this.prisma.user.create({
      data: { ...data, provider: 'credentials', name, role: 'USER' },
    });
  }

  async checkUserExist(email: string, provider: string) {
    const isExist = await this.prisma.user.findUnique({
      where: {
        email_provider: { email, provider },
      },
    });

    return {
      data: isExist,
    };
  }

  async login(payload: LoginDto, key: string | string[] | undefined) {
    if (key != 'adisya') {
      throw new HttpException('Wrong api key', HttpStatus.BAD_REQUEST);
    }

    if (payload.provider === 'credentials' && payload.password) {
      const isExist = await this.prisma.user.findUnique({
        where: {
          email_provider: { email: payload.email, provider: 'credentials' },
        },
      });

      if (!isExist) {
        throw new HttpException('Email not registered', HttpStatus.NOT_FOUND);
      }

      const checkPassword = await compare(payload.password, isExist.password!); // compare password yang dikirim dengan password yang ada di tabel
      if (checkPassword) {
        const payloadJWT: JwtPayload = {
          id: isExist.id,
          email: isExist.email,
          role: isExist.role,
        };

        return {
          ...isExist,
          access_token: this.jwtService.sign(payloadJWT),
        };
      } else {
        throw new HttpException(
          'email dan password tidak sama',
          HttpStatus.UNPROCESSABLE_ENTITY,
        );
      }
    } else if (payload.provider === 'google') {
      const isExist = await this.prisma.user.findUnique({
        where: {
          email_provider: { email: payload.email, provider: 'google' },
        },
      });

      if (isExist) {
        console.log('udah terdaftar');
        const payloadJWT: JwtPayload = {
          id: isExist.id,
          email: isExist.email,
          role: isExist.role,
        };

        return {
          ...isExist,
          access_token: this.jwtService.sign(payloadJWT),
        };
      }

      const name = payload.email.split('@')[0];
      const newUser = await this.prisma.user.create({
        data: { provider: 'google', email: payload.email, name, role: 'USER' },
      });
      const payloadJWT: JwtPayload = {
        id: newUser.id,
        email: newUser.email,
        role: newUser.role,
      };

      console.log('belum terdaftar');

      return {
        ...newUser,
        access_token: this.jwtService.sign(payloadJWT),
      };
    } else {
      throw new HttpException('Ada kesalahan', HttpStatus.BAD_REQUEST);
    }
  }
}
