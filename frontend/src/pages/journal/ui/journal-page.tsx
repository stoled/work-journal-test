import { CalendarDays, ClipboardList, Filter, HardHat } from 'lucide-react'

import { dateFilterSchema } from '@/features/journal-filters/model/date-filter.schema'
import { useJournalFiltersStore } from '@/features/journal-filters/model/filters.store'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'

const journalHighlights = [
  {
    title: 'Ежедневный учёт',
    description: 'Фиксация выполненных работ по датам, объёмам и исполнителям.',
    icon: ClipboardList,
  },
  {
    title: 'Фильтр по дате',
    description: 'Состояние фильтра уже вынесено в отдельный store для следующего шага.',
    icon: CalendarDays,
  },
  {
    title: 'Справочник работ',
    description: 'Основа готова для выбора вида работ из предзаполненного списка.',
    icon: HardHat,
  },
]

export function JournalPage() {
  const { selectedDate, sortDirection, setSelectedDate, toggleSortDirection } =
    useJournalFiltersStore()

  const parsedDate = dateFilterSchema.safeParse({ selectedDate })

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
      <section className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-card/90 px-6 py-8 shadow-[0_24px_80px_rgba(61,41,21,0.08)] backdrop-blur sm:px-8 lg:px-10">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <Badge className="bg-primary/12 text-primary hover:bg-primary/12">
              Строительный журнал работ
            </Badge>
            <div className="space-y-3">
              <h1 className="text-4xl font-semibold tracking-[-0.04em] text-foreground sm:text-5xl">
                Чистая основа для журнала выполненных работ
              </h1>
              <p className="max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
                Шаблон Vite удалён. Frontend переведён на FSD-структуру и готов к следующему шагу: подключению форм, таблицы записей и API.
              </p>
            </div>
          </div>

          <Card className="w-full max-w-md border-border/70 bg-background/80">
            <CardHeader className="space-y-3">
              <CardTitle className="flex items-center gap-2 text-xl">
                <Filter className="size-5 text-primary" />
                Базовый фильтр
              </CardTitle>
              <CardDescription>
                Состояние фильтра уже хранится в Zustand. На следующем шаге оно будет связано со списком записей.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <label className="flex flex-col gap-2 text-sm text-muted-foreground">
                Дата выполнения
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(event) => setSelectedDate(event.target.value)}
                  className="h-11 rounded-xl border border-input bg-background px-4 text-foreground outline-none transition focus:border-primary"
                />
              </label>

              <div className="flex items-center justify-between rounded-xl bg-secondary/70 px-4 py-3 text-sm text-secondary-foreground">
                <span>Проверка Zod</span>
                <span>{parsedDate.success ? 'Дата валидна' : 'Ожидается YYYY-MM-DD'}</span>
              </div>

              <Button type="button" variant="secondary" className="w-full" onClick={toggleSortDirection}>
                Сортировка: {sortDirection === 'desc' ? 'сначала новые' : 'сначала старые'}
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="grid gap-4 py-6 md:grid-cols-3">
        {journalHighlights.map(({ title, description, icon: Icon }) => (
          <Card key={title} className="border-border/70 bg-card/80">
            <CardHeader>
              <div className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground">
                <Icon className="size-5" />
              </div>
              <CardTitle className="text-lg">{title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-6 text-muted-foreground">{description}</p>
            </CardContent>
          </Card>
        ))}
      </section>
    </main>
  )
}