import { IsIn, IsOptional, Matches } from 'class-validator';

export class ListJournalEntriesDto {
  @IsOptional()
  @Matches(/^\d{4}-\d{2}-\d{2}$/)
  performedAt?: string;

  @IsOptional()
  @IsIn(['asc', 'desc'])
  sort?: 'asc' | 'desc';
}
