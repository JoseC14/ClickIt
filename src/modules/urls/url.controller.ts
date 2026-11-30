import { Body, Controller, Post } from '@nestjs/common';
import { CreateUrlDto } from './dto/create-url.dto';
import { UrlService } from './url.service';

@Controller('url')
export class UrlController {
  constructor(private readonly urlService: UrlService) {}
  @Post()
  create(@Body() dto: CreateUrlDto) {
    return this.urlService.create(dto);
  }
}
