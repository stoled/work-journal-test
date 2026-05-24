import { JournalEntryForm } from '@/features/journal-entry-form'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog'

import { useEditJournalEntryModel } from '../model/use-journal-page'

export function EditJournalEntryDialogSection() {
  const editModel = useEditJournalEntryModel()

  return (
    <Dialog open={editModel.isEditDialogOpen} onOpenChange={editModel.onOpenChange}>
      <DialogContent className="max-h-[min(90vh,860px)] max-w-3xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Обновить запись журнала</DialogTitle>
          <DialogDescription>
            Изменения сохраняются через backend API и сразу отражаются в журнале.
          </DialogDescription>
        </DialogHeader>

        {editModel.editingEntry ? (
          <JournalEntryForm
            key={editModel.editingEntry.id}
            workTypes={editModel.workTypes}
            initialEntry={editModel.editingEntry}
            isSubmitting={editModel.isSubmitting}
            submitError={editModel.submitError}
            submitLabel="Сохранить изменения"
            onSubmit={editModel.onSubmit}
            onCancel={editModel.onCancel}
          />
        ) : null}
      </DialogContent>
    </Dialog>
  )
}