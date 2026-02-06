import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, LessThanOrEqual, MoreThanOrEqual } from 'typeorm';
import { Income } from './entities/income.entity';
import { CreateIncomeDto } from './dto/create-income.dto';
import { UpdateIncomeDto } from './dto/update-income.dto';
import { QueryIncomeDto } from './dto/query-income.dto';

@Injectable()
export class IncomeService {
  constructor(
    @InjectRepository(Income)
    private incomeRepository: Repository<Income>,
  ) {}

  async findAll(query: QueryIncomeDto): Promise<Income[]> {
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

    return this.incomeRepository.find({
      where,
      relations: ['category'],
      order: { date: 'DESC', createdAt: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Income> {
    const income = await this.incomeRepository.findOne({
      where: { id, userId: 1 },
      relations: ['category'],
    });
    if (!income) {
      throw new NotFoundException(`Income with ID ${id} not found`);
    }
    return income;
  }

  async create(createIncomeDto: CreateIncomeDto): Promise<Income> {
    const income = this.incomeRepository.create({
      ...createIncomeDto,
      userId: 1,
    });
    const saved = await this.incomeRepository.save(income);
    return this.findOne(saved.id);
  }

  async update(id: number, updateIncomeDto: UpdateIncomeDto): Promise<Income> {
    const income = await this.findOne(id);
    Object.assign(income, updateIncomeDto);
    await this.incomeRepository.save(income);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    const income = await this.findOne(id);
    await this.incomeRepository.remove(income);
  }
}
