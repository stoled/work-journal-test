import { JournalEntryForm } from '@/features/journal-entry-form'

import { useJournalEntryFormModel } from '../model/use-journal-page'

export function JournalEntryFormSection() {
  const formModel = useJournalEntryFormModel()

  return (
    <JournalEntryForm
      key={formModel.editingEntry?.id ?? 'create'}
      workTypes={formModel.workTypes}
      initialEntry={formModel.editingEntry}
      isSubmitting={formModel.isSubmitting}
      submitError={formModel.submitError}
      onSubmit={formModel.onSubmit}
      onCancelEdit={formModel.onCancelEdit}
    />
  )
}