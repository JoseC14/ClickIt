import { IsAlphanumeric, Length } from 'class-validator';

export class RedirectParamsDto {
  @IsAlphanumeric()
  @Length(8)
  code: string;
}
