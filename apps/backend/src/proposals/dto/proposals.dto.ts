import { Transform } from 'class-transformer';
import {
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from 'class-validator';

const toInt = (value: unknown): unknown => {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }

  const numeric = Number(value);
  return Number.isNaN(numeric) ? value : numeric;
};

export class CreateProposalDto {
  @Transform(({ value }) => toInt(value))
  @IsInt()
  categoryId: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title: string;

  @Transform(({ value }) => toInt(value))
  @IsInt()
  investmentAmount: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  city: string;

  @IsString()
  @IsNotEmpty()
  description: string;

  @Transform(({ value }) => toInt(value))
  @IsInt()
  @IsOptional()
  statusId?: number;
}

export class UpdateProposalDto {
  @Transform(({ value }) => toInt(value))
  @IsInt()
  @IsOptional()
  categoryId?: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @IsOptional()
  title?: string;

  @Transform(({ value }) => toInt(value))
  @IsInt()
  @IsOptional()
  investmentAmount?: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  @IsOptional()
  city?: string;

  @IsString()
  @IsNotEmpty()
  @IsOptional()
  description?: string;

  @Transform(({ value }) => toInt(value))
  @IsInt()
  @IsOptional()
  statusId?: number;
}

export class UpdateProposalStatusDto {
  @Transform(({ value }) => toInt(value))
  @IsInt()
  statusId: number;
}
