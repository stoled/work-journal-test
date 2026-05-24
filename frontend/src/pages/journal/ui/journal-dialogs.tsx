import { DeleteJournalEntryDialogSection } from './delete-journal-entry-dialog-section'
import { EditJournalEntryDialogSection } from './edit-journal-entry-dialog-section'

export function JournalDialogs() {
  return (
    <>
      <EditJournalEntryDialogSection />
      <DeleteJournalEntryDialogSection />
    </>
  )
}