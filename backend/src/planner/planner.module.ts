import { Module } from '@nestjs/common';
import { PlannerController } from './planner.controller.js';
import { PlannerService } from './planner.service.js';

// ListingsModule is global and exports ListingsService, so the planner can
// estimate from the same database (or seed fallback) as the listing pages.
@Module({
  controllers: [PlannerController],
  providers: [PlannerService],
})
export class PlannerModule {}
