import { Trash2 } from "lucide-react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
} from "@/shared/ui/alert-dialog";

import { useDeleteJournalEntryModel } from "../model";

export function DeleteJournalEntryDialogSection() {
  const deleteModel = useDeleteJournalEntryModel();

  return (
    <AlertDialog
      open={deleteModel.isDeleteDialogOpen}
      onOpenChange={deleteModel.onOpenChange}
    >
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogMedia className="bg-destructive/10 text-destructive">
            <Trash2 />
          </AlertDialogMedia>
          <AlertDialogTitle>Удалить запись?</AlertDialogTitle>
          <AlertDialogDescription>
            {deleteModel.pendingDeleteEntry
              ? `Запись за ${deleteModel.pendingDeleteEntry.performedAt} будет удалена без возможности восстановления.`
              : "Запись будет удалена без возможности восстановления."}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel
            disabled={deleteModel.isDeleting}
            onClick={deleteModel.onCancel}
          >
            Отмена
          </AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            disabled={deleteModel.isDeleting}
            onClick={deleteModel.onConfirm}
          >
            {deleteModel.isDeleting ? "Удаление..." : "Удалить"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
