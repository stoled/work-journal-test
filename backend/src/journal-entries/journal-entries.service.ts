import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';

import { Prisma } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';
import { CreateJournalEntryDto } from './dto/create-journal-entry.dto';
import { ListJournalEntriesDto } from './dto/list-journal-entries.dto';
import { UpdateJournalEntryDto } from './dto/update-journal-entry.dto';

const DEFAULT_JOURNAL_ENTRIES_LIMIT = 100;

@Injectable()
export class JournalEntriesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: ListJournalEntriesDto) {
    const sortDirection = query.sort ?? 'desc';
    const offset = query.offset ?? 0;
    const limit = query.limit ?? DEFAULT_JOURNAL_ENTRIES_LIMIT;
    const where = query.performedAt
      ? {
          performedAt: this.toDateOnly(query.performedAt),
        }
      : undefined;
    const [total, entries] = await Promise.all([
      this.prisma.journalEntry.count({ where }),
      this.prisma.journalEntry.findMany({
        where,
        orderBy: [
          {
            performedAt: sortDirection,
          },
          {
            id: sortDirection,
          },
        ],
        skip: offset,
        take: limit,
      }),
    ]);

    return {
      items: entries.map((entry) => this.toResponse(entry)),
      total,
      offset,
      limit,
    };
  }

  async findOne(id: number) {
    const entry = await this.prisma.journalEntry.findUnique({
      where: { id },
    });

    if (!entry) {
      throw new NotFoundException(`Journal entry ${id} not found`);
    }

    return this.toResponse(entry);
  }

  async create(dto: CreateJournalEntryDto) {
    const entry = await this.prisma.journalEntry.create({
      data: {
        performedAt: this.toDateOnly(dto.performedAt),
        workType: dto.workType,
        volume: new Prisma.Decimal(dto.volume),
        unit: dto.unit.trim(),
        performerName: dto.performerName.trim(),
      },
    });

    return this.toResponse(entry);
  }

  async update(id: number, dto: UpdateJournalEntryDto) {
    try {
      const entry = await this.prisma.journalEntry.update({
        where: { id },
        data: {
          performedAt: dto.performedAt
            ? this.toDateOnly(dto.performedAt)
            : undefined,
          workType: dto.workType,
          volume:
            dto.volume === undefined
              ? undefined
              : new Prisma.Decimal(dto.volume),
          unit: dto.unit?.trim(),
          performerName: dto.performerName?.trim(),
        },
      });

      return this.toResponse(entry);
    } catch (error) {
      this.throwNotFoundIfMissingJournalEntry(error, id);
      throw error;
    }
  }

  async remove(id: number) {
    try {
      await this.prisma.journalEntry.delete({
        where: { id },
      });
    } catch (error) {
      this.throwNotFoundIfMissingJournalEntry(error, id);
      throw error;
    }

    return { success: true };
  }

  private toDateOnly(value: string) {
    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));

    if (
      Number.isNaN(year) ||
      Number.isNaN(month) ||
      Number.isNaN(day) ||
      date.getUTCFullYear() !== year ||
      date.getUTCMonth() !== month - 1 ||
      date.getUTCDate() !== day
    ) {
      throw new BadRequestException(
        'performedAt must be a valid calendar date in YYYY-MM-DD format',
      );
    }

    return date;
  }

  private throwNotFoundIfMissingJournalEntry(
    error: unknown,
    id: number,
  ): never | void {
    if (
      error instanceof Prisma.PrismaClientKnownRequestError &&
      error.code === 'P2025'
    ) {
      throw new NotFoundException(`Journal entry ${id} not found`);
    }
  }

  private toResponse(entry: {
    id: number;
    performedAt: Date;
    workType: string;
    volume: Prisma.Decimal;
    unit: string;
    performerName: string;
    createdAt: Date;
    updatedAt: Date;
  }) {
    return {
      id: entry.id,
      performedAt: entry.performedAt.toISOString().slice(0, 10),
      workType: entry.workType,
      volume: entry.volume.toNumber(),
      unit: entry.unit,
      performerName: entry.performerName,
      createdAt: entry.createdAt.toISOString(),
      updatedAt: entry.updatedAt.toISOString(),
    };
  }
}
