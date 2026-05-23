-- CreateEnum
CREATE TYPE "WorkType" AS ENUM ('BRICK_PARTITIONS', 'FORMWORK_INSTALLATION', 'REBAR_TYING', 'CONCRETE_POURING', 'WALL_PLASTERING');

-- CreateTable
CREATE TABLE "JournalEntry" (
    "id" SERIAL NOT NULL,
    "performedAt" DATE NOT NULL,
    "workType" "WorkType" NOT NULL,
    "volume" DECIMAL(10,2) NOT NULL,
    "unit" TEXT NOT NULL,
    "performerName" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "JournalEntry_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "JournalEntry_performedAt_idx" ON "JournalEntry"("performedAt");

-- CreateIndex
CREATE INDEX "JournalEntry_workType_idx" ON "JournalEntry"("workType");
