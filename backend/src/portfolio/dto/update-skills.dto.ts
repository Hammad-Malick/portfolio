import { IsArray, IsOptional, IsString } from 'class-validator';

export class UpdateSkillsDto {
  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  frontend?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  backend?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  databases?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tools?: string[];

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  architecture?: string[];
}
