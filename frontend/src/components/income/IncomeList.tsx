import type { Income } from '@/types'
import { formatCurrency } from '@/lib/utils'
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface IncomeListProps {
  incomes: Income[]
  onDelete: (id: number) => void
}

export function IncomeList({ incomes, onDelete }: IncomeListProps) {
  if (incomes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
        <p>오늘 수입 내역이 없습니다</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {incomes.map((income) => (
        <div
          key={income.id}
          className="flex items-center justify-between rounded-lg border p-4"
        >
          <div className="flex items-center gap-3">
            <div
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: income.category?.color ?? '#6B7280' }}
            />
            <div>
              <p className="font-medium">{income.category?.name}</p>
              {income.description && (
                <p className="text-sm text-muted-foreground">
                  {income.description}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-income">
              +{formatCurrency(income.amount)}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(income.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
