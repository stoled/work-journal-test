import { useJournalEntriesTable } from '../model/use-journal-entries-table'
import { JournalEntriesTable } from './journal-entries-table'

export function JournalEntriesTableSection() {
  const tableModel = useJournalEntriesTable()

  return <JournalEntriesTable {...tableModel} />
}