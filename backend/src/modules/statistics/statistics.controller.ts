import { Controller, Get, Query } from '@nestjs/common';
import { StatisticsService } from './statistics.service';
import { QueryStatisticsDto } from './dto/query-statistics.dto';

@Controller('statistics')
export class StatisticsController {
  constructor(private readonly statisticsService: StatisticsService) {}

  @Get('summary')
  getSummary(@Query() query: QueryStatisticsDto) {
    return this.statisticsService.getSummary(query);
  }

  @Get('by-category')
  getByCategory(@Query() query: QueryStatisticsDto) {
    return this.statisticsService.getByCategory(query);
  }
}
