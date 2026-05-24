import { CreateJournalEntryDialogSection } from './create-journal-entry-dialog-section'

export function JournalPageHeader() {
  return (
    <div className="flex items-center justify-between flex-wrap gap-4 mt-2">
      <h1 className="text-xl font-bold">Журнал работ</h1>
      <CreateJournalEntryDialogSection />
    </div>
  )
}