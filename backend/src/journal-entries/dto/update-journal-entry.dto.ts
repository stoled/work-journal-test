import {
  IsEnum,
  Max,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import { Transform, type TransformFnParams } from 'class-transformer';
import { WorkType } from '@prisma/client';

const MAX_JOURNAL_ENTRY_VOLUME = 99999999.99;
const trimStringValue = ({ value }: TransformFnParams): unknown =>
  typeof value === 'string' ? value.trim() : value;

export class UpdateJournalEntryDto {
  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  performedAt?: string;

  @IsOptional()
  @IsEnum(WorkType)
  workType?: WorkType;

  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  @Max(MAX_JOURNAL_ENTRY_VOLUME)
  volume?: number;

  @IsOptional()
  @Transform(trimStringValue)
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  unit?: string;

  @IsOptional()
  @Transform(trimStringValue)
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  performerName?: string;
}
