import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';

import { PrismaService } from '../prisma/prisma.service';
import { CreateJournalEntryDto } from './dto/create-journal-entry.dto';
import { ListJournalEntriesDto } from './dto/list-journal-entries.dto';
import { UpdateJournalEntryDto } from './dto/update-journal-entry.dto';

@Injectable()
export class JournalEntriesService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: ListJournalEntriesDto) {
    const entries = await this.prisma.journalEntry.findMany({
      where: query.performedAt
        ? {
            performedAt: this.toDateOnly(query.performedAt),
          }
        : undefined,
      orderBy: {
        performedAt: query.sort ?? 'desc',
      },
    });

    return entries.map((entry) => this.toResponse(entry));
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
    await this.ensureExists(id);

    const entry = await this.prisma.journalEntry.update({
      where: { id },
      data: {
        performedAt: dto.performedAt
          ? this.toDateOnly(dto.performedAt)
          : undefined,
        workType: dto.workType,
        volume:
          dto.volume === undefined ? undefined : new Prisma.Decimal(dto.volume),
        unit: dto.unit?.trim(),
        performerName: dto.performerName?.trim(),
      },
    });

    return this.toResponse(entry);
  }

  async remove(id: number) {
    await this.ensureExists(id);

    await this.prisma.journalEntry.delete({
      where: { id },
    });

    return { success: true };
  }

  private async ensureExists(id: number) {
    const entry = await this.prisma.journalEntry.findUnique({
      where: { id },
      select: { id: true },
    });

    if (!entry) {
      throw new NotFoundException(`Journal entry ${id} not found`);
    }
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
      throw new BadRequestException('performedAt must be a valid calendar date in YYYY-MM-DD format');
    }

    return date;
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
