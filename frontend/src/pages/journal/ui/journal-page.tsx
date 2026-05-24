import { JournalFilters } from '@/features/journal-filters'

import { useJournalPageData, useJournalPageStatus } from '../model'
import { JournalDialogs } from './journal-dialogs'
import { JournalEntriesTableSection } from './journal-entries-table-section'
import { JournalPageHeader } from './journal-page-header'

export function JournalPage() {
  useJournalPageData()
  useJournalPageStatus()

  return (
    <main className="container mx-auto p-2">
      <section className="flex flex-col gap-6">
        <JournalPageHeader />

        <JournalFilters />

        <JournalEntriesTableSection />
      </section>

      <JournalDialogs />
    </main>
  )
}
