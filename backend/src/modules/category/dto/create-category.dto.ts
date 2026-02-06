import { IsString, IsIn, IsOptional, MaxLength } from 'class-validator';
import { CategoryType } from '../entities/category.entity';

export class CreateCategoryDto {
  @IsString()
  @MaxLength(50)
  name: string;

  @IsIn(['expense', 'income'])
  type: CategoryType;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  icon?: string;

  @IsOptional()
  @IsString()
  @MaxLength(20)
  color?: string;
}
