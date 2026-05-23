import { Module } from '@nestjs/common';

import { WorkTypesController } from './work-types.controller';

@Module({
  controllers: [WorkTypesController],
})
export class WorkTypesModule {}
