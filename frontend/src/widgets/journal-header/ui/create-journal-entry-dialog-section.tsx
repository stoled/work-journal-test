import { lazy, Suspense } from 'react'

import { Plus } from 'lucide-react'

import { Button } from '@/shared/ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/shared/ui/dialog'

import { useCreateJournalEntryDialog } from '../model/use-create-journal-entry-dialog'

const JournalEntryForm = lazy(async () => {
  const module = await import('@/features/journal-entry-form')

  return { default: module.JournalEntryForm }
})

export function CreateJournalEntryDialogSection() {
  const createModel = useCreateJournalEntryDialog()

  return (
    <Dialog open={createModel.isCreateEntryDialogOpen} onOpenChange={createModel.onOpenChange}>
      <DialogTrigger
        render={
          <Button
            className="w-full sm:w-auto"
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
        </DialogHeader>

        <Suspense fallback={<JournalEntryFormFallback />}>
          <JournalEntryForm
            key="create"
            initialEntry={null}
            isSubmitting={createModel.isSubmitting}
            submitLabel="Добавить запись"
            onSubmit={createModel.onSubmit}
            onCancel={createModel.onCancel}
          />
        </Suspense>
      </DialogContent>
    </Dialog>
  )
}

function JournalEntryFormFallback() {
  return <div className="py-6 text-sm text-muted-foreground">Загружаем форму...</div>
}