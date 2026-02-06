import type { Category } from '@/types'
import { cn } from '@/lib/utils'
import {
  Car,
  UtensilsCrossed,
  HeartPulse,
  Home,
  Smartphone,
  Ticket,
  ShoppingBag,
  MoreHorizontal,
  Banknote,
  TrendingUp,
  Gift,
} from 'lucide-react'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Car,
  UtensilsCrossed,
  HeartPulse,
  Home,
  Smartphone,
  Ticket,
  ShoppingBag,
  MoreHorizontal,
  Banknote,
  TrendingUp,
  Gift,
}

interface CategoryButtonProps {
  category: Category
  isSelected: boolean
  onClick: () => void
}

export function CategoryButton({
  category,
  isSelected,
  onClick,
}: CategoryButtonProps) {
  const Icon = category.icon ? iconMap[category.icon] : MoreHorizontal

  return (
    <button
      onClick={onClick}
      className={cn(
        'flex flex-col items-center justify-center gap-2 rounded-xl p-4 transition-all',
        'min-h-[80px] min-w-[80px]',
        'active:scale-95',
        isSelected
          ? 'bg-primary text-primary-foreground shadow-lg'
          : 'bg-secondary hover:bg-secondary/80'
      )}
      style={{
        borderColor: isSelected ? category.color : 'transparent',
        borderWidth: '2px',
      }}
    >
      {Icon && <Icon className="h-6 w-6" />}
      <span className="text-sm font-medium">{category.name}</span>
    </button>
  )
}
