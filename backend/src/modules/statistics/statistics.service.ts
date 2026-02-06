import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between } from 'typeorm';
import { Expense } from '../expense/entities/expense.entity';
import { Income } from '../income/entities/income.entity';
import { QueryStatisticsDto } from './dto/query-statistics.dto';

export interface Summary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
  startDate: string;
  endDate: string;
}

export interface CategorySummary {
  categoryId: number;
  categoryName: string;
  total: number;
  percentage: number;
  type: 'expense' | 'income';
}

@Injectable()
export class StatisticsService {
  constructor(
    @InjectRepository(Expense)
    private expenseRepository: Repository<Expense>,
    @InjectRepository(Income)
    private incomeRepository: Repository<Income>,
  ) {}

  async getSummary(query: QueryStatisticsDto): Promise<Summary> {
    const { startDate, endDate } = query;

    const expenses = await this.expenseRepository.find({
      where: {
        userId: 1,
        date: Between(startDate, endDate),
      },
    });

    const incomes = await this.incomeRepository.find({
      where: {
        userId: 1,
        date: Between(startDate, endDate),
      },
    });

    const totalExpense = expenses.reduce(
      (sum, e) => sum + Number(e.amount),
      0,
    );
    const totalIncome = incomes.reduce((sum, i) => sum + Number(i.amount), 0);

    return {
      totalIncome,
      totalExpense,
      balance: totalIncome - totalExpense,
      startDate,
      endDate,
    };
  }

  async getByCategory(query: QueryStatisticsDto): Promise<CategorySummary[]> {
    const { startDate, endDate } = query;

    const expenseResult = await this.expenseRepository
      .createQueryBuilder('expense')
      .select('expense.categoryId', 'categoryId')
      .addSelect('category.name', 'categoryName')
      .addSelect('SUM(expense.amount)', 'total')
      .innerJoin('expense.category', 'category')
      .where('expense.userId = :userId', { userId: 1 })
      .andWhere('expense.date BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      })
      .groupBy('expense.categoryId')
      .addGroupBy('category.name')
      .getRawMany();

    const incomeResult = await this.incomeRepository
      .createQueryBuilder('income')
      .select('income.categoryId', 'categoryId')
      .addSelect('category.name', 'categoryName')
      .addSelect('SUM(income.amount)', 'total')
      .innerJoin('income.category', 'category')
      .where('income.userId = :userId', { userId: 1 })
      .andWhere('income.date BETWEEN :startDate AND :endDate', {
        startDate,
        endDate,
      })
      .groupBy('income.categoryId')
      .addGroupBy('category.name')
      .getRawMany();

    const expenseTotal = expenseResult.reduce(
      (sum, e) => sum + Number(e.total),
      0,
    );
    const incomeTotal = incomeResult.reduce(
      (sum, i) => sum + Number(i.total),
      0,
    );

    const expenseCategories: CategorySummary[] = expenseResult.map((e) => ({
      categoryId: Number(e.categoryId),
      categoryName: e.categoryName,
      total: Number(e.total),
      percentage: expenseTotal > 0 ? (Number(e.total) / expenseTotal) * 100 : 0,
      type: 'expense' as const,
    }));

    const incomeCategories: CategorySummary[] = incomeResult.map((i) => ({
      categoryId: Number(i.categoryId),
      categoryName: i.categoryName,
      total: Number(i.total),
      percentage: incomeTotal > 0 ? (Number(i.total) / incomeTotal) * 100 : 0,
      type: 'income' as const,
    }));

    return [...expenseCategories, ...incomeCategories];
  }
}
