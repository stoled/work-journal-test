import { AlertCircle } from 'lucide-react'

import { Card, CardContent } from '@/shared/ui/card'

import { CreateJournalEntryDialogSection } from './create-journal-entry-dialog-section'
import { EditJournalEntryDialogSection } from './edit-journal-entry-dialog-section'
import { useJournalPageData, useJournalPageStatus } from '../model/use-journal-page'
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
            <Card size="sm" className="border border-primary/20 bg-primary/5 text-primary shadow-none">
              <CardContent className="py-4">{feedbackMessage}</CardContent>
            </Card>
          ) : null}

          {pageErrors.length > 0 ? (
            <Card size="sm" className="border border-destructive/30 bg-destructive/5 text-destructive shadow-none">
              <CardContent className="py-4">
                <div className="flex items-start gap-3">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  <div className="space-y-1">
                  {pageErrors.map((error) => (
                    <p key={error}>{error}</p>
                  ))}
                </div>
                </div>
              </CardContent>
            </Card>
          ) : null}

          <CreateJournalEntryDialogSection />
        </div>

        <JournalEntriesTableSection />
      </section>

      <EditJournalEntryDialogSection />
    </main>
  )
}