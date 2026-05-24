import { NotFoundException } from '@nestjs/common';
import { describe, expect, it, jest } from '@jest/globals';

jest.mock('../prisma/prisma.service', () => ({
  PrismaService: class PrismaService {},
}));

jest.mock('@prisma/client', () => ({
  PrismaClient: class PrismaClient {},
  Prisma: {
    Decimal: class Decimal {
      constructor(private readonly value: number) {}

      toNumber() {
        return this.value;
      }
    },
    PrismaClientKnownRequestError: class PrismaClientKnownRequestError extends Error {
      code: string;

      constructor(code: string) {
        super(`Prisma error ${code}`);
        this.code = code;
      }
    },
  },
  WorkType: {
    BRICK_PARTITIONS: 'BRICK_PARTITIONS',
    FORMWORK_INSTALLATION: 'FORMWORK_INSTALLATION',
    REBAR_TYING: 'REBAR_TYING',
    CONCRETE_POURING: 'CONCRETE_POURING',
    WALL_PLASTERING: 'WALL_PLASTERING',
  },
}));

import { Prisma } from '@prisma/client';

import { JournalEntriesService } from './journal-entries.service';

describe('JournalEntriesService', () => {
  const createPrismaMock = () => ({
    $transaction: jest.fn<(args: unknown) => Promise<unknown>>(),
    journalEntry: {
      count: jest.fn<(args: unknown) => Promise<number>>(),
      findMany: jest.fn<(args: unknown) => Promise<unknown[]>>(),
      findUnique: jest.fn<(args: unknown) => Promise<unknown>>(),
      create: jest.fn<(args: unknown) => Promise<unknown>>(),
      update: jest.fn<(args: unknown) => Promise<unknown>>(),
      delete: jest.fn<(args: unknown) => Promise<unknown>>(),
    },
  });

  it('applies stable ordering and pagination to list queries', async () => {
    const prisma = createPrismaMock();
    prisma.journalEntry.count.mockResolvedValue(120);
    prisma.journalEntry.findMany.mockResolvedValue([]);
    const service = new JournalEntriesService(prisma as never);

    await expect(
      service.findAll({
        sort: 'asc',
        performedAt: '2026-05-24',
        offset: 20,
        limit: 50,
      }),
    ).resolves.toEqual({
      items: [],
      total: 120,
      offset: 20,
      limit: 50,
    });

    expect(prisma.journalEntry.count).toHaveBeenCalledWith({
      where: {
        performedAt: new Date(Date.UTC(2026, 4, 24)),
      },
    });

    expect(prisma.journalEntry.findMany).toHaveBeenCalledWith({
      where: {
        performedAt: new Date(Date.UTC(2026, 4, 24)),
      },
      orderBy: [{ performedAt: 'asc' }, { id: 'asc' }],
      skip: 20,
      take: 50,
    });
  });

  it('maps Prisma update not-found errors to Nest not-found exceptions', async () => {
    const prisma = createPrismaMock();
    prisma.journalEntry.update.mockRejectedValue(
      createPrismaKnownRequestError('P2025'),
    );
    const service = new JournalEntriesService(prisma as never);

    await expect(
      service.update(42, {
        performerName: 'Ivan Petrov',
      }),
    ).rejects.toThrow(new NotFoundException('Journal entry 42 not found'));
  });

  it('maps Prisma delete not-found errors to Nest not-found exceptions', async () => {
    const prisma = createPrismaMock();
    prisma.journalEntry.delete.mockRejectedValue(
      createPrismaKnownRequestError('P2025'),
    );
    const service = new JournalEntriesService(prisma as never);

    await expect(service.remove(42)).rejects.toThrow(
      new NotFoundException('Journal entry 42 not found'),
    );
  });
});

function createPrismaKnownRequestError(code: string) {
  return Object.assign(
    Object.create(Prisma.PrismaClientKnownRequestError.prototype),
    {
      code,
    },
  ) as Prisma.PrismaClientKnownRequestError;
}
