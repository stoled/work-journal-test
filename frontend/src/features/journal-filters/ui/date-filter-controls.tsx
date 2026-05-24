import { Button } from '@/shared/ui/button'
import { DatePicker } from '@/shared/ui/date-picker'

type DateFilterControlsProps = {
  selectedDate: string
  onDateChange: (value: string) => void
  onResetDate: () => void
}

export function DateFilterControls({
  selectedDate,
  onDateChange,
  onResetDate,
}: DateFilterControlsProps) {
  return (
    <div className="flex items-center gap-2">
      <DatePicker
        value={selectedDate}
        onChange={onDateChange}
        placeholder="Выберите дату фильтра"
      />

      <Button type="button" variant="outline" onClick={onResetDate}>
        Сбросить дату
      </Button>
    </div>
  )
}