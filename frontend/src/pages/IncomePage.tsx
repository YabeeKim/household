import { useState } from 'react'
import { format } from 'date-fns'
import { ko } from 'date-fns/locale'
import { Calendar as CalendarIcon } from 'lucide-react'
import { useCategories } from '@/hooks/useCategories'
import { useIncomes, useCreateIncome, useDeleteIncome } from '@/hooks/useIncomes'
import { CategoryButton } from '@/components/expense/CategoryButton'
import { AmountInput } from '@/components/expense/AmountInput'
import { IncomeList } from '@/components/income/IncomeList'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Calendar } from '@/components/ui/calendar'
import { cn, formatCurrency } from '@/lib/utils'

export function IncomePage() {
  const today = format(new Date(), 'yyyy-MM-dd')
  const [selectedDate, setSelectedDate] = useState<Date>(new Date())
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null)
  const [amount, setAmount] = useState(0)
  const [description, setDescription] = useState('')

  const dateString = format(selectedDate, 'yyyy-MM-dd')

  const { data: categories = [], isLoading: categoriesLoading } = useCategories('income')
  const { data: incomes = [], isLoading: incomesLoading } = useIncomes({
    startDate: dateString,
    endDate: dateString,
  })

  const createIncome = useCreateIncome()
  const deleteIncome = useDeleteIncome()

  const totalToday = incomes.reduce((sum, i) => sum + Number(i.amount), 0)

  const handleSubmit = () => {
    if (!selectedCategoryId || amount === 0) return

    createIncome.mutate(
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
      deleteIncome.mutate(id)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg">수입 입력</CardTitle>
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
              isLoading={createIncome.isPending}
            />
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-lg">
              {dateString === today ? '오늘' : format(selectedDate, 'M월 d일', { locale: ko })} 수입
            </CardTitle>
            <span className="text-xl font-bold text-income">
              +{formatCurrency(totalToday)}
            </span>
          </CardHeader>
          <CardContent>
            {incomesLoading ? (
              <div className="flex justify-center py-4">로딩 중...</div>
            ) : (
              <IncomeList incomes={incomes} onDelete={handleDelete} />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
