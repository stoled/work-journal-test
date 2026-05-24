import { Trash2 } from "lucide-react";

import { formatHumanDate } from "@/shared/lib/date";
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

import { useDeleteJournalEntryDialog } from "../model/use-delete-journal-entry-dialog";

export function DeleteJournalEntryDialogSection() {
  const deleteModel = useDeleteJournalEntryDialog();

  return (
    <AlertDialog
      open={deleteModel.isDeleteDialogOpen}
      onOpenChange={deleteModel.onOpenChange}
    >
      <AlertDialogContent size="sm">
        <AlertDialogHeader>
          <AlertDialogTitle>Удалить запись?</AlertDialogTitle>
          <AlertDialogDescription>
            {deleteModel.pendingDeleteEntry
              ? `Запись за ${formatHumanDate(deleteModel.pendingDeleteEntry.performedAt)} будет удалена без возможности восстановления.`
              : "Запись будет удалена без возможности восстановления."}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter с>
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
