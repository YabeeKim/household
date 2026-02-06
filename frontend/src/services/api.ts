import axios from 'axios'
import type {
  Category,
  Expense,
  Income,
  CreateExpenseDto,
  UpdateExpenseDto,
  CreateIncomeDto,
  UpdateIncomeDto,
  Summary,
  CategorySummary,
  LoginRequest,
  LoginResponse,
} from '@/types'

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
})

export const authApi = {
  login: async (dto: LoginRequest): Promise<LoginResponse> => {
    const { data } = await api.post<LoginResponse>('/auth/login', dto)
    return data
  },
}

export const categoryApi = {
  getAll: async (type?: 'expense' | 'income'): Promise<Category[]> => {
    const params = type ? { type } : {}
    const { data } = await api.get<Category[]>('/categories', { params })
    return data
  },

  getById: async (id: number): Promise<Category> => {
    const { data } = await api.get<Category>(`/categories/${id}`)
    return data
  },
}

export const expenseApi = {
  getAll: async (params?: {
    startDate?: string
    endDate?: string
    categoryId?: number
  }): Promise<Expense[]> => {
    const { data } = await api.get<Expense[]>('/expenses', { params })
    return data
  },

  getById: async (id: number): Promise<Expense> => {
    const { data } = await api.get<Expense>(`/expenses/${id}`)
    return data
  },

  create: async (dto: CreateExpenseDto): Promise<Expense> => {
    const { data } = await api.post<Expense>('/expenses', dto)
    return data
  },

  update: async (id: number, dto: UpdateExpenseDto): Promise<Expense> => {
    const { data } = await api.patch<Expense>(`/expenses/${id}`, dto)
    return data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/expenses/${id}`)
  },
}

export const incomeApi = {
  getAll: async (params?: {
    startDate?: string
    endDate?: string
    categoryId?: number
  }): Promise<Income[]> => {
    const { data } = await api.get<Income[]>('/incomes', { params })
    return data
  },

  getById: async (id: number): Promise<Income> => {
    const { data } = await api.get<Income>(`/incomes/${id}`)
    return data
  },

  create: async (dto: CreateIncomeDto): Promise<Income> => {
    const { data } = await api.post<Income>('/incomes', dto)
    return data
  },

  update: async (id: number, dto: UpdateIncomeDto): Promise<Income> => {
    const { data } = await api.patch<Income>(`/incomes/${id}`, dto)
    return data
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/incomes/${id}`)
  },
}

export const statisticsApi = {
  getSummary: async (params: {
    startDate: string
    endDate: string
  }): Promise<Summary> => {
    const { data } = await api.get<Summary>('/statistics/summary', { params })
    return data
  },

  getByCategory: async (params: {
    startDate: string
    endDate: string
  }): Promise<CategorySummary[]> => {
    const { data } = await api.get<CategorySummary[]>('/statistics/by-category', {
      params,
    })
    return data
  },
}
