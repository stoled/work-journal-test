import { useJournalEntriesTableModel } from '../model/use-journal-entries-table-model'
import { JournalEntriesTable } from './journal-entries-table'

export function JournalEntriesTableSection() {
  const tableModel = useJournalEntriesTableModel()

  return <JournalEntriesTable {...tableModel} />
}