import { AlertCircle } from 'lucide-react'

import { Alert, AlertDescription, AlertTitle } from '@/shared/ui/alert'

import { useJournalPageData, useJournalPageStatus } from '../model'
import { CreateJournalEntryDialogSection } from './create-journal-entry-dialog-section'
import { EditJournalEntryDialogSection } from './edit-journal-entry-dialog-section'
import { JournalEntriesTableSection } from './journal-entries-table-section'
import { JournalFiltersSection } from './journal-filters-section'

export function JournalPage() {
  useJournalPageData()

  const { feedbackMessage, pageErrors } = useJournalPageStatus()

  return (
    <main className="min-h-screen bg-muted/30 px-4 py-6 md:px-6 lg:px-8">
      <section className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[380px_minmax(0,1fr)]">
        <div className="space-y-6">
          <JournalFiltersSection />

          {feedbackMessage ? (
            <Alert className="border-primary/20 bg-primary/5 text-primary">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Готово</AlertTitle>
              <AlertDescription>{feedbackMessage}</AlertDescription>
            </Alert>
          ) : null}

          {pageErrors.length > 0 ? (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Не удалось загрузить данные</AlertTitle>
              <AlertDescription>
                <div className="space-y-1">
                  {pageErrors.map((error) => (
                    <p key={error}>{error}</p>
                  ))}
                </div>
              </AlertDescription>
            </Alert>
          ) : null}

          <CreateJournalEntryDialogSection />
        </div>

        <JournalEntriesTableSection />
      </section>

      <EditJournalEntryDialogSection />
    </main>
  )
}