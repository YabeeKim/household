import { useState, useMemo } from 'react'
import { format, startOfMonth, endOfMonth, startOfYear, endOfYear, subMonths } from 'date-fns'
import { ko } from 'date-fns/locale'
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from 'recharts'
import { useSummary, useCategoryStatistics } from '@/hooks/useStatistics'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { formatCurrency, formatNumber } from '@/lib/utils'

type PeriodType = 'month' | 'year'

export function StatisticsPage() {
  const [period, setPeriod] = useState<PeriodType>('month')
  const [selectedMonth, setSelectedMonth] = useState(new Date())

  const dateRange = useMemo(() => {
    if (period === 'month') {
      return {
        startDate: format(startOfMonth(selectedMonth), 'yyyy-MM-dd'),
        endDate: format(endOfMonth(selectedMonth), 'yyyy-MM-dd'),
      }
    }
    return {
      startDate: format(startOfYear(selectedMonth), 'yyyy-MM-dd'),
      endDate: format(endOfYear(selectedMonth), 'yyyy-MM-dd'),
    }
  }, [period, selectedMonth])

  const { data: summary, isLoading: summaryLoading } = useSummary(dateRange)
  const { data: categoryStats = [], isLoading: categoryLoading } =
    useCategoryStatistics(dateRange)

  const expenseStats = categoryStats.filter((c) => c.type === 'expense')
  const incomeStats = categoryStats.filter((c) => c.type === 'income')

  const COLORS = [
    '#3B82F6',
    '#EF4444',
    '#EC4899',
    '#8B5CF6',
    '#06B6D4',
    '#F59E0B',
    '#10B981',
    '#6B7280',
  ]

  const handlePrevMonth = () => {
    setSelectedMonth((prev) => subMonths(prev, 1))
  }

  const handleNextMonth = () => {
    setSelectedMonth((prev) => {
      const next = new Date(prev)
      next.setMonth(prev.getMonth() + 1)
      return next
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={handlePrevMonth}
            className="rounded-lg border p-2 hover:bg-accent"
          >
            &lt;
          </button>
          <h2 className="text-xl font-bold">
            {period === 'month'
              ? format(selectedMonth, 'yyyy년 M월', { locale: ko })
              : format(selectedMonth, 'yyyy년', { locale: ko })}
          </h2>
          <button
            onClick={handleNextMonth}
            className="rounded-lg border p-2 hover:bg-accent"
          >
            &gt;
          </button>
        </div>

        <Tabs
          value={period}
          onValueChange={(v) => setPeriod(v as PeriodType)}
        >
          <TabsList>
            <TabsTrigger value="month">월별</TabsTrigger>
            <TabsTrigger value="year">연간</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              총 수입
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-income">
              {summaryLoading
                ? '...'
                : `+${formatCurrency(summary?.totalIncome ?? 0)}`}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              총 지출
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-expense">
              {summaryLoading
                ? '...'
                : `-${formatCurrency(summary?.totalExpense ?? 0)}`}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              잔액
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div
              className={`text-2xl font-bold ${
                (summary?.balance ?? 0) >= 0 ? 'text-income' : 'text-expense'
              }`}
            >
              {summaryLoading
                ? '...'
                : formatCurrency(summary?.balance ?? 0)}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>카테고리별 지출</CardTitle>
          </CardHeader>
          <CardContent>
            {categoryLoading ? (
              <div className="flex h-64 items-center justify-center">
                로딩 중...
              </div>
            ) : expenseStats.length === 0 ? (
              <div className="flex h-64 items-center justify-center text-muted-foreground">
                지출 내역이 없습니다
              </div>
            ) : (
              <>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={expenseStats}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="total"
                      nameKey="categoryName"
                    >
                      {expenseStats.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => formatCurrency(value)}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {expenseStats.map((stat, index) => (
                    <div
                      key={stat.categoryId}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="h-3 w-3 rounded-full"
                          style={{
                            backgroundColor: COLORS[index % COLORS.length],
                          }}
                        />
                        <span>{stat.categoryName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">
                          {formatCurrency(stat.total)}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          ({formatNumber(Math.round(stat.percentage))}%)
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>카테고리별 수입</CardTitle>
          </CardHeader>
          <CardContent>
            {categoryLoading ? (
              <div className="flex h-64 items-center justify-center">
                로딩 중...
              </div>
            ) : incomeStats.length === 0 ? (
              <div className="flex h-64 items-center justify-center text-muted-foreground">
                수입 내역이 없습니다
              </div>
            ) : (
              <>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={incomeStats}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={2}
                      dataKey="total"
                      nameKey="categoryName"
                    >
                      {incomeStats.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={COLORS[index % COLORS.length]}
                        />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value: number) => formatCurrency(value)}
                    />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
                <div className="mt-4 space-y-2">
                  {incomeStats.map((stat, index) => (
                    <div
                      key={stat.categoryId}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className="h-3 w-3 rounded-full"
                          style={{
                            backgroundColor: COLORS[index % COLORS.length],
                          }}
                        />
                        <span>{stat.categoryName}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">
                          {formatCurrency(stat.total)}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          ({formatNumber(Math.round(stat.percentage))}%)
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
