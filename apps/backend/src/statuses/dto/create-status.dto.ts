import { IsBoolean, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateStatusDto {
  @IsString()
  @MaxLength(255)
  name: string;

  @IsString()
  @MaxLength(255)
  color: string;

  @IsString()
  @MaxLength(255)
  icon: string;

  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}
