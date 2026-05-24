import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, Matches, Max, Min } from 'class-validator';

const MAX_JOURNAL_ENTRIES_LIMIT = 200;

export class ListJournalEntriesDto {
  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  performedAt?: string;

  @IsOptional()
  @IsIn(['asc', 'desc'])
  sort?: 'asc' | 'desc';

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(0)
  offset?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(MAX_JOURNAL_ENTRIES_LIMIT)
  limit?: number;
}
