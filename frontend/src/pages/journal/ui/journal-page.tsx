import { AlertCircle } from "lucide-react";

import { Alert, AlertDescription, AlertTitle } from "@/shared/ui/alert";

import { useJournalPageData, useJournalPageStatus } from "../model";
import { CreateJournalEntryDialogSection } from "./create-journal-entry-dialog-section";
import { EditJournalEntryDialogSection } from "./edit-journal-entry-dialog-section";
import { JournalEntriesTableSection } from "./journal-entries-table-section";
import { JournalFiltersSection } from "./journal-filters-section";

export function JournalPage() {
  useJournalPageData();

  const { feedbackMessage, pageErrors } = useJournalPageStatus();

  return (
    <main className="container mx-auto p-2">
      <section className="flex flex-col gap-6">
        <div>
          {feedbackMessage ? (
            <Alert className="border-primary/20 bg-primary/5 text-primary">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Готово</AlertTitle>
              <AlertDescription>{feedbackMessage}</AlertDescription>
            </Alert>
          ) : null}

          {pageErrors.length > 0 ? (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertTitle>Не удалось загрузить данные</AlertTitle>
              <AlertDescription>
                <div className="space-y-1">
                  {pageErrors.map((error) => (
                    <p key={error}>{error}</p>
                  ))}
                </div>
              </AlertDescription>
            </Alert>
          ) : null}
        </div>

        <div className="flex items-center justify-between flex-wrap gap-4">
          <h1 className="text-2xl font-bold">Журнал работ</h1>
          <CreateJournalEntryDialogSection />
        </div>

        <JournalFiltersSection />

        <JournalEntriesTableSection />
      </section>

      <EditJournalEntryDialogSection />
    </main>
  );
}
