import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { incomeApi } from '@/services/api'
import type { CreateIncomeDto, UpdateIncomeDto } from '@/types'

interface IncomeQueryParams {
  startDate?: string
  endDate?: string
  categoryId?: number
}

export function useIncomes(params?: IncomeQueryParams) {
  return useQuery({
    queryKey: ['incomes', params],
    queryFn: () => incomeApi.getAll(params),
  })
}

export function useCreateIncome() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (dto: CreateIncomeDto) => incomeApi.create(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['incomes'] })
      queryClient.invalidateQueries({ queryKey: ['statistics'] })
    },
  })
}

export function useUpdateIncome() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, dto }: { id: number; dto: UpdateIncomeDto }) =>
      incomeApi.update(id, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['incomes'] })
      queryClient.invalidateQueries({ queryKey: ['statistics'] })
    },
  })
}

export function useDeleteIncome() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) => incomeApi.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['incomes'] })
      queryClient.invalidateQueries({ queryKey: ['statistics'] })
    },
  })
}
