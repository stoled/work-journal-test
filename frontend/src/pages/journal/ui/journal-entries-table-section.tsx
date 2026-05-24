import { JournalEntriesTable } from '@/entities/journal-entry'

import { useJournalEntriesTableModel } from '../model/use-journal-page'

export function JournalEntriesTableSection() {
  const tableModel = useJournalEntriesTableModel()

  return <JournalEntriesTable {...tableModel} />
}