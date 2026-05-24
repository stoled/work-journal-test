import 'reflect-metadata';

import { describe, expect, it } from '@jest/globals';
import { plainToInstance } from 'class-transformer';
import { validate } from 'class-validator';

import { CreateJournalEntryDto } from './create-journal-entry.dto';
import { ListJournalEntriesDto } from './list-journal-entries.dto';
import { UpdateJournalEntryDto } from './update-journal-entry.dto';

describe('Journal entry DTO validation', () => {
  it('rejects create volume beyond database precision', async () => {
    const dto = plainToInstance(CreateJournalEntryDto, {
      performedAt: '2026-05-24',
      workType: 'BRICK_PARTITIONS',
      volume: 123456789.12,
      unit: 'm2',
      performerName: 'Ivan Petrov',
    });

    const errors = await validate(dto);

    expect(errors.some((error) => error.property === 'volume')).toBe(true);
  });

  it('rejects update volume beyond database precision', async () => {
    const dto = plainToInstance(UpdateJournalEntryDto, {
      volume: 123456789.12,
    });

    const errors = await validate(dto);

    expect(errors.some((error) => error.property === 'volume')).toBe(true);
  });

  it('rejects list limit above server cap', async () => {
    const dto = plainToInstance(ListJournalEntriesDto, {
      limit: '500',
    });

    const errors = await validate(dto);

    expect(errors.some((error) => error.property === 'limit')).toBe(true);
  });
});
