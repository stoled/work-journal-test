import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  Matches,
  MaxLength,
} from 'class-validator';
import { WorkType } from '@prisma/client';

export class CreateJournalEntryDto {
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  performedAt!: string;

  @IsEnum(WorkType)
  workType!: WorkType;

  @IsNumber({ maxDecimalPlaces: 2 })
  @IsPositive()
  volume!: number;

  @IsString()
  @IsNotEmpty()
  @MaxLength(20)
  unit!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  performerName!: string;
}
