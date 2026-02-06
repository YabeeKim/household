import { useState, useEffect } from 'react'
import { formatNumber } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Delete, Check } from 'lucide-react'

interface AmountInputProps {
  value: number
  onChange: (value: number) => void
  onSubmit: () => void
  isLoading?: boolean
}

export function AmountInput({
  value,
  onChange,
  onSubmit,
  isLoading,
}: AmountInputProps) {
  const [displayValue, setDisplayValue] = useState(value.toString())

  useEffect(() => {
    setDisplayValue(value === 0 ? '' : value.toString())
  }, [value])

  const handleDigit = (digit: string) => {
    const newValue = displayValue + digit
    const numValue = parseInt(newValue, 10)
    if (numValue <= 999999999) {
      setDisplayValue(newValue)
      onChange(numValue)
    }
  }

  const handleDelete = () => {
    const newValue = displayValue.slice(0, -1)
    setDisplayValue(newValue)
    onChange(newValue ? parseInt(newValue, 10) : 0)
  }

  const handleClear = () => {
    setDisplayValue('')
    onChange(0)
  }

  const digits = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0']

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-end rounded-xl bg-secondary p-4">
        <span className="text-3xl font-bold tabular-nums">
          {displayValue ? `${formatNumber(parseInt(displayValue, 10))}원` : '0원'}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {digits.map((digit) => (
          <Button
            key={digit}
            variant="secondary"
            size="xl"
            onClick={() => handleDigit(digit)}
            className="text-xl font-semibold"
          >
            {digit}
          </Button>
        ))}
        <Button
          variant="secondary"
          size="xl"
          onClick={handleDelete}
          onDoubleClick={handleClear}
        >
          <Delete className="h-6 w-6" />
        </Button>
      </div>

      <Button
        size="xl"
        onClick={onSubmit}
        disabled={value === 0 || isLoading}
        className="w-full"
      >
        <Check className="mr-2 h-5 w-5" />
        저장
      </Button>
    </div>
  )
}
