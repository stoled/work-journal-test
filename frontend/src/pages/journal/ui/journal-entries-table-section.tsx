import { useJournalEntriesTableModel } from '../model'
import { JournalEntriesTable } from './journal-entries-table'

export function JournalEntriesTableSection() {
  const tableModel = useJournalEntriesTableModel()

  return <JournalEntriesTable {...tableModel} />
}