import { JournalFilters } from '@/features/journal-filters'
import { JournalDialogs } from '@/widgets/journal-dialogs'
import { JournalEntriesTableSection } from '@/widgets/journal-entries'
import { JournalPageHeader } from '@/widgets/journal-header'

import { useJournalPage } from '../model/use-journal-page'

export function JournalPage() {
  useJournalPage()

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
