import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Res,
  UseGuards,
} from '@nestjs/common';
import { CreateUrlDto } from './dto/create-url.dto';
import { UrlService } from './url.service';
import { RedirectParamsDto } from './dto/redirect-params.dto';
import type { Response } from 'express';
import { AuthGuard } from '../auth/auth.guard';

@Controller('url')
export class UrlController {
  constructor(private readonly urlService: UrlService) {}
  @Post()
  create(@Body() dto: CreateUrlDto) {
    return this.urlService.create(dto);
  }

  @Get(':code')
  async redirectUrl(@Param() code: RedirectParamsDto, @Res() res: Response) {
    const originalUrl = await this.urlService.redirectUrl(code.code);

    return res.redirect(originalUrl);
  }

  @UseGuards(AuthGuard)
  @Get('/list/:page')
  async list(@Param('page', ParseIntPipe) page: number) {
    return await this.urlService.list(page);
  }
}
