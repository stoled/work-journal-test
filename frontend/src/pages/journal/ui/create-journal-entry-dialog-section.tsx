import { Plus } from 'lucide-react'

import { JournalEntryForm } from '@/features/journal-entry-form'
import { Button } from '@/shared/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/ui/dialog'

import { useCreateJournalEntryModel } from '../model/use-journal-page'

export function CreateJournalEntryDialogSection() {
  const createModel = useCreateJournalEntryModel()

  return (
    <Dialog open={createModel.isCreateEntryDialogOpen} onOpenChange={createModel.onOpenChange}>
      <DialogTrigger
        render={
          <Button
            className="w-full sm:w-auto"
            size="lg"
            data-testid="create-entry-button"
            onClick={createModel.onCreateClick}
          />
        }
      >
        <Plus size={16} />
        Новая запись
      </DialogTrigger>
      <DialogContent className="max-h-[min(90vh,860px)] max-w-3xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Добавить запись в журнал</DialogTitle>
          <DialogDescription>
            Новая запись валидируется на клиенте через Zod и сохраняется через backend API.
          </DialogDescription>
        </DialogHeader>

        <JournalEntryForm
          key="create"
          workTypes={createModel.workTypes}
          initialEntry={null}
          isSubmitting={createModel.isSubmitting}
          submitError={createModel.submitError}
          submitLabel="Добавить запись"
          onSubmit={createModel.onSubmit}
          onCancel={createModel.onCancel}
        />
      </DialogContent>
    </Dialog>
  )
}