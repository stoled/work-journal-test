import { lazy, Suspense } from 'react'

import { AppProviders } from '@/app/providers'

const JournalPage = lazy(async () => {
  const module = await import('@/pages/journal')

  return { default: module.JournalPage }
})

export function App() {
  return (
    <AppProviders>
      <Suspense fallback={<AppFallback />}> 
        <JournalPage />
      </Suspense>
    </AppProviders>
  )
}

function AppFallback() {
  return (
    <main className="container mx-auto p-2">
      <section className="flex flex-col gap-6">
        <div className="rounded-xl border border-dashed border-border bg-muted/20 px-6 py-12 text-center text-sm text-muted-foreground">
          Загружаем журнал работ...
        </div>
      </section>
    </main>
  )
}