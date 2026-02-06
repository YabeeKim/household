import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, LessThanOrEqual, MoreThanOrEqual } from 'typeorm';
import { Expense } from './entities/expense.entity';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { UpdateExpenseDto } from './dto/update-expense.dto';
import { QueryExpenseDto } from './dto/query-expense.dto';

@Injectable()
export class ExpenseService {
  constructor(
    @InjectRepository(Expense)
    private expenseRepository: Repository<Expense>,
  ) {}

  async findAll(query: QueryExpenseDto): Promise<Expense[]> {
    const where: Record<string, unknown> = { userId: 1 };

    if (query.startDate && query.endDate) {
      where.date = Between(query.startDate, query.endDate);
    } else if (query.startDate) {
      where.date = MoreThanOrEqual(query.startDate);
    } else if (query.endDate) {
      where.date = LessThanOrEqual(query.endDate);
    }

    if (query.categoryId) {
      where.categoryId = query.categoryId;
    }

    return this.expenseRepository.find({
      where,
      relations: ['category'],
      order: { date: 'DESC', createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Expense> {
    const expense = await this.expenseRepository.findOne({
      where: { id, userId: 1 },
      relations: ['category'],
    });
    if (!expense) {
      throw new NotFoundException(`Expense with ID ${id} not found`);
    }
    return expense;
  }

  async create(createExpenseDto: CreateExpenseDto): Promise<Expense> {
    const expense = this.expenseRepository.create({
      ...createExpenseDto,
      userId: 1,
    });
    const saved = await this.expenseRepository.save(expense);
    return this.findOne(saved.id);
  }

  async update(id: number, updateExpenseDto: UpdateExpenseDto): Promise<Expense> {
    const expense = await this.findOne(id);
    Object.assign(expense, updateExpenseDto);
    await this.expenseRepository.save(expense);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const expense = await this.findOne(id);
    await this.expenseRepository.remove(expense);
  }
}
