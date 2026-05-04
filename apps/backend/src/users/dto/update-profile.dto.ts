import { IsEmail, IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateProfileDto {
  @IsString()
  @MaxLength(100)
  @IsOptional()
  firstName?: string;

  @IsString()
  @MaxLength(100)
  @IsOptional()
  lastName?: string;

  @IsString()
  @MaxLength(100)
  @IsOptional()
  patronimic?: string;

  @IsEmail()
  @IsOptional()
  email?: string;

  @IsString()
  @MaxLength(30)
  @IsOptional()
  phone?: string;
}

export class ProfileResponseDto {
  photo: string;
  firstName: string;
  lastName: string;
  patronimic: string;
  email: string;
  phone: string;
}
