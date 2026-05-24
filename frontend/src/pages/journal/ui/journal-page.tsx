import { useJournalPageData, useJournalPageStatus } from "../model";
import { CreateJournalEntryDialogSection } from "./create-journal-entry-dialog-section";
import { DeleteJournalEntryDialogSection } from "./delete-journal-entry-dialog-section";
import { EditJournalEntryDialogSection } from "./edit-journal-entry-dialog-section";
import { JournalEntriesTableSection } from "./journal-entries-table-section";
import { JournalFiltersSection } from "./journal-filters-section";

export function JournalPage() {
  useJournalPageData();
  useJournalPageStatus();

  return (
    <main className="container mx-auto p-2">
      <section className="flex flex-col gap-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <h1 className="text-2xl font-bold">Журнал работ</h1>
          <CreateJournalEntryDialogSection />
        </div>

        <JournalFiltersSection />

        <JournalEntriesTableSection />
      </section>

      <EditJournalEntryDialogSection />
      <DeleteJournalEntryDialogSection />
    </main>
  );
}
