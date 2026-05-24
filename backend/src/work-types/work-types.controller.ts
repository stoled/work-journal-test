import { Controller, Get } from '@nestjs/common';

import { WorkType } from '../../generated/prisma/enums';

const workTypeLabels: Record<WorkType, string> = {
  BRICK_PARTITIONS: 'Кладка перегородок',
  FORMWORK_INSTALLATION: 'Монтаж опалубки',
  REBAR_TYING: 'Вязка арматуры',
  CONCRETE_POURING: 'Заливка бетона',
  WALL_PLASTERING: 'Штукатурка стен',
};

@Controller('work-types')
export class WorkTypesController {
  @Get()
  findAll() {
    return Object.values(WorkType).map((value) => ({
      value,
      label: workTypeLabels[value as WorkType],
    }));
  }
}
