import { lazy, Suspense } from 'react'

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/shared/ui/dialog'

import { useEditJournalEntryDialog } from '../model/use-edit-journal-entry-dialog'

const JournalEntryForm = lazy(async () => {
  const module = await import('@/features/journal-entry-form')

  return { default: module.JournalEntryForm }
})

export function EditJournalEntryDialogSection() {
  const editModel = useEditJournalEntryDialog()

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
          <Suspense fallback={<JournalEntryFormFallback />}>
            <JournalEntryForm
              key={editModel.editingEntry.id}
              initialEntry={editModel.editingEntry}
              isSubmitting={editModel.isSubmitting}
              submitLabel="Сохранить изменения"
              onSubmit={editModel.onSubmit}
              onCancel={editModel.onCancel}
            />
          </Suspense>
        ) : null}
      </DialogContent>
    </Dialog>
  )
}

function JournalEntryFormFallback() {
  return <div className="py-6 text-sm text-muted-foreground">Загружаем форму...</div>
}