export interface User {
  id: number
  username: string
  name: string
}

export interface LoginRequest {
  username: string
  password: string
}

export interface LoginResponse {
  user: User
  message: string
}

export type CategoryType = 'expense' | 'income'

export interface Category {
  id: number
  name: string
  type: CategoryType
  icon?: string
  color?: string
  createdAt: string
  updatedAt: string
}

export interface Expense {
  id: number
  amount: number
  description?: string
  date: string
  categoryId: number
  category?: Category
  userId: number
  createdAt: string
  updatedAt: string
}

export interface Income {
  id: number
  amount: number
  description?: string
  date: string
  categoryId: number
  category?: Category
  userId: number
  createdAt: string
  updatedAt: string
}

export interface CreateExpenseDto {
  amount: number
  description?: string
  date: string
  categoryId: number
}

export interface UpdateExpenseDto {
  amount?: number
  description?: string
  date?: string
  categoryId?: number
}

export interface CreateIncomeDto {
  amount: number
  description?: string
  date: string
  categoryId: number
}

export interface UpdateIncomeDto {
  amount?: number
  description?: string
  date?: string
  categoryId?: number
}

export interface Summary {
  totalIncome: number
  totalExpense: number
  balance: number
  startDate: string
  endDate: string
}

export interface CategorySummary {
  categoryId: number
  categoryName: string
  total: number
  percentage: number
  type: CategoryType
}

export type PeriodType = 'daily' | 'weekly' | 'monthly' | 'yearly'

export interface StatisticsQuery {
  startDate: string
  endDate: string
  period?: PeriodType
}
