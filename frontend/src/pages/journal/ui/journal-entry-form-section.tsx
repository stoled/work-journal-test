import { JournalEntryForm } from '@/features/journal-entry-form'

import { useJournalPage } from '../model/use-journal-page'

export function JournalEntryFormSection() {
  const {
    workTypes,
    editingEntry,
    isSubmitting,
    submitError,
    handleSubmit,
    stopEditing,
  } = useJournalPage()

  return (
    <JournalEntryForm
      key={editingEntry?.id ?? 'create'}
      workTypes={workTypes}
      initialEntry={editingEntry}
      isSubmitting={isSubmitting}
      submitError={submitError}
      onSubmit={handleSubmit}
      onCancelEdit={stopEditing}
    />
  )
}