import { useQuery } from '@tanstack/react-query'
import { categoryApi } from '@/services/api'
import type { CategoryType } from '@/types'

export function useCategories(type?: CategoryType) {
  return useQuery({
    queryKey: ['categories', type],
    queryFn: () => categoryApi.getAll(type),
  })
}
