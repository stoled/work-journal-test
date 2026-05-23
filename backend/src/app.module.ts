import { Module } from '@nestjs/common';

import { HealthController } from './health.controller';
import { JournalEntriesModule } from './journal-entries/journal-entries.module';
import { PrismaModule } from './prisma/prisma.module';
import { WorkTypesModule } from './work-types/work-types.module';

@Module({
  imports: [PrismaModule, JournalEntriesModule, WorkTypesModule],
  controllers: [HealthController],
})
export class AppModule {}
