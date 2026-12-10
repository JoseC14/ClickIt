import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../prisma/prisma.service';
import { AuthDto } from './auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
  ) {}

  async register({ email, password }: AuthDto) {
    const exists = await this.prisma.admin.findUnique({ where: { email } });
    if (exists) throw new ConflictException('E-mail já cadastrado');

    const hash = await bcrypt.hash(password, 10);
    const user = await this.prisma.admin.create({
      data: { email, password: hash },
    });
    return { id: user.id, email: user.email };
  }

  async login({ email, password }: AuthDto) {
    const user = await this.prisma.admin.findUnique({ where: { email } });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException('Credenciais inválidas');
    }
    return {
      access_token: await this.jwt.signAsync({
        sub: user.id,
        email: user.email,
      }),
    };
  }
}
