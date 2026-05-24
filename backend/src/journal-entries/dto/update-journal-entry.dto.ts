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
import { Transform } from 'class-transformer';
import { WorkType } from '../../../generated/prisma/enums';

const MAX_JOURNAL_ENTRY_VOLUME = 99999999.99;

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
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  unit?: string;

  @IsOptional()
  @Transform(({ value }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  performerName?: string;
}
