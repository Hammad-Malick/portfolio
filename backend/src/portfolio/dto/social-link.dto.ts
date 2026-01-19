import { IsNotEmpty, IsString } from 'class-validator';

export class SocialLinkDto {
  @IsString()
  @IsNotEmpty()
  type: string;

  @IsString()
  @IsNotEmpty()
  url: string;

  @IsString()
  @IsNotEmpty()
  label: string;
}
