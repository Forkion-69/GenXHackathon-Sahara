import { Body, Controller, Post } from '@nestjs/common';
import { PlannerService } from './planner.service.js';
import { parsePlannerInput } from './planner.validation.js';

@Controller('planner')
export class PlannerController {
  constructor(private readonly plannerService: PlannerService) {}

  @Post('estimate')
  estimate(@Body() body: unknown) {
    return this.plannerService.estimate(parsePlannerInput(body));
  }
}
