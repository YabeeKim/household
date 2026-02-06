import type { Expense } from '@/types'
import { formatCurrency } from '@/lib/utils'
import { Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ExpenseListProps {
  expenses: Expense[]
  onDelete: (id: number) => void
}

export function ExpenseList({ expenses, onDelete }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-8 text-muted-foreground">
        <p>오늘 지출 내역이 없습니다</p>
      </div>
    )
  }

  return (
    <div className="space-y-2">
      {expenses.map((expense) => (
        <div
          key={expense.id}
          className="flex items-center justify-between rounded-lg border p-4"
        >
          <div className="flex items-center gap-3">
            <div
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: expense.category?.color ?? '#6B7280' }}
            />
            <div>
              <p className="font-medium">{expense.category?.name}</p>
              {expense.description && (
                <p className="text-sm text-muted-foreground">
                  {expense.description}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="font-semibold text-expense">
              -{formatCurrency(expense.amount)}
            </span>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(expense.id)}
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  )
}
