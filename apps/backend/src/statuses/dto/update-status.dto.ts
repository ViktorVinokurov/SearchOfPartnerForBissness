import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateStatusDto {
  @IsString()
  @MaxLength(255)
  @IsOptional()
  name?: string;

  @IsString()
  @MaxLength(255)
  @IsOptional()
  color?: string;

  @IsString()
  @MaxLength(255)
  @IsOptional()
  icon?: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
