import { IsDateString, IsOptional, IsIn } from 'class-validator';

export type PeriodType = 'daily' | 'weekly' | 'monthly' | 'yearly';

export class QueryStatisticsDto {
  @IsDateString()
  startDate: string;

  @IsDateString()
  endDate: string;

  @IsOptional()
  @IsIn(['daily', 'weekly', 'monthly', 'yearly'])
  period?: PeriodType;
}
