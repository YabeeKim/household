import { useQuery } from '@tanstack/react-query'
import { statisticsApi } from '@/services/api'

interface StatisticsParams {
  startDate: string
  endDate: string
}

export function useSummary(params: StatisticsParams) {
  return useQuery({
    queryKey: ['statistics', 'summary', params],
    queryFn: () => statisticsApi.getSummary(params),
    enabled: !!params.startDate && !!params.endDate,
  })
}

export function useCategoryStatistics(params: StatisticsParams) {
  return useQuery({
    queryKey: ['statistics', 'by-category', params],
    queryFn: () => statisticsApi.getByCategory(params),
    enabled: !!params.startDate && !!params.endDate,
  })
}
