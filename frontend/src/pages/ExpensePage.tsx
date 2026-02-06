import { useState } from 'react'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import { Calendar as CalendarIcon } from 'lucide-react'
import { useCategories } from '@/hooks/useCategories'
import { useExpenses, useCreateExpense, useDeleteExpense } from '@/hooks/useExpenses'
import { CategoryButton } from '@/components/expense/CategoryButton'
import { AmountInput } from '@/components/expense/AmountInput'
import { ExpenseList } from '@/components/expense/ExpenseList'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Calendar } from '@/components/ui/calendar'
import { cn, formatCurrency } from '@/lib/utils'

export function ExpensePage() {
  const today = format(new Date(), 'yyyy-MM-dd')
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null)
  const [amount, setAmount] = useState(0)
  const [description, setDescription] = useState('')

  const dateString = format(selectedDate, 'yyyy-MM-dd')

  const { data: categories = [], isLoading: categoriesLoading } = useCategories('expense')
  const { data: expenses = [], isLoading: expensesLoading } = useExpenses({
    startDate: dateString,
    endDate: dateString,
  })

  const createExpense = useCreateExpense()
  const deleteExpense = useDeleteExpense()

  const totalToday = expenses.reduce((sum, e) => sum + Number(e.amount), 0)

  const handleSubmit = () => {
    if (!selectedCategoryId || amount === 0) return

    createExpense.mutate(
      {
        categoryId: selectedCategoryId,
        amount,
        date: dateString,
        description: description || undefined,
      },
      {
        onSuccess: () => {
          setAmount(0)
          setDescription('')
          setSelectedCategoryId(null)
        },
      }
    )
  }

  const handleDelete = (id: number) => {
    if (confirm('삭제하시겠습니까?')) {
      deleteExpense.mutate(id)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg">지출 입력</CardTitle>
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    'justify-start text-left font-normal',
                    !selectedDate && 'text-muted-foreground'
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {format(selectedDate, 'PPP', { locale: ko })}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar
                  mode="single"
                  selected={selectedDate}
                  onSelect={(date) => date && setSelectedDate(date)}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
          </CardHeader>
          <CardContent className="space-y-4">
            {categoriesLoading ? (
              <div className="flex justify-center py-4">로딩 중...</div>
            ) : (
              <div className="grid grid-cols-4 gap-2">
                {categories.map((category) => (
                  <CategoryButton
                    key={category.id}
                    category={category}
                    isSelected={selectedCategoryId === category.id}
                    onClick={() => setSelectedCategoryId(category.id)}
                  />
                ))}
              </div>
            )}

            <Input
              placeholder="메모 (선택사항)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />

            <AmountInput
              value={amount}
              onChange={setAmount}
              onSubmit={handleSubmit}
              isLoading={createExpense.isPending}
            />
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg">
              {dateString === today ? '오늘' : format(selectedDate, 'M월 d일', { locale: ko })} 지출
            </CardTitle>
            <span className="text-xl font-bold text-expense">
              -{formatCurrency(totalToday)}
            </span>
          </CardHeader>
          <CardContent>
            {expensesLoading ? (
              <div className="flex justify-center py-4">로딩 중...</div>
            ) : (
              <ExpenseList expenses={expenses} onDelete={handleDelete} />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
