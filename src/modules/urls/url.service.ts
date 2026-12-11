import { Injectable, NotFoundException, UseGuards } from '@nestjs/common';
import { PrismaService } from 'src/prisma/prisma.service';
import { CreateUrlDto } from './dto/create-url.dto';
import { randomBytes } from 'node:crypto';
import { chars } from 'src/consts';
import { Prisma, Url } from 'src/generated/prisma/client';

@Injectable()
export class UrlService {
  constructor(private readonly prismaService: PrismaService) {}

  async create(dto: CreateUrlDto): Promise<string | undefined> {
    const bytes = randomBytes(8);
    let code = '';

    for (let i = 0; i < 8; i++) {
      code += chars[bytes[i] % chars.length];
    }

    for (let j = 0; j < 5; j++) {
      try {
        const url = await this.prismaService.url.create({
          data: { ...dto, shortCode: code },
        });

        return url.shortCode;
      } catch (e) {
        if (
          e instanceof Prisma.PrismaClientKnownRequestError &&
          e.code === 'P2002'
        ) {
          continue;
        }
        throw e;
      }
    }
  }

  async redirectUrl(code: string): Promise<string> {
    const url = await this.prismaService.url.findUnique({
      where: { shortCode: code },
    });

    if (url === null) {
      throw new NotFoundException('URL não encontrada!');
    }
    return url.originalUrl;
  }

  async list(page: number): Promise<Url[]> {
    const items = await this.prismaService.url.findMany({
      skip: (page - 1) * 10,
      take: 10,
      orderBy: { id: 'asc' },
    });

    if (items == null) {
      throw new NotFoundException('Nenhuma URL Cadastrada!');
    }

    return items;
  }
}
