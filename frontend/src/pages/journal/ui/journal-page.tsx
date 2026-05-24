import { AlertCircle } from 'lucide-react'

import { JournalEntriesTable } from '@/entities/journal-entry'
import { JournalEntryForm } from '@/features/journal-entry-form'
import { JournalFilters } from '@/features/journal-filters'
import { Card, CardContent } from '@/shared/ui/card'

import { useJournalPage } from '../model/use-journal-page'

export function JournalPage() {
  const {
    selectedDate,
    sortDirection,
    entries,
    workTypes,
    editingEntry,
    isEntriesLoading,
    isSubmitting,
    deletingEntryId,
    submitError,
    feedbackMessage,
    workTypeLabels,
    pageErrors,
    isDateValid,
    setSelectedDate,
    toggleSortDirection,
    resetSelectedDate,
    startEditing,
    stopEditing,
    handleSubmit,
    handleDelete,
  } = useJournalPage()

  return (
    <main className="min-h-screen bg-muted/30 px-4 py-6 md:px-6 lg:px-8">
      <section className="mx-auto grid max-w-7xl gap-6 xl:grid-cols-[380px_minmax(0,1fr)]">
        <div className="space-y-6">
          <JournalFilters
            selectedDate={selectedDate}
            sortDirection={sortDirection}
            isDateValid={isDateValid}
            resultsCount={entries.length}
            isLoading={isEntriesLoading}
            onDateChange={setSelectedDate}
            onResetDate={resetSelectedDate}
            onToggleSort={toggleSortDirection}
          />

          {feedbackMessage ? (
            <Card size="sm" className="border border-primary/20 bg-primary/5 text-primary shadow-none">
              <CardContent className="py-4">{feedbackMessage}</CardContent>
            </Card>
          ) : null}

          {pageErrors.length > 0 ? (
            <Card size="sm" className="border border-destructive/30 bg-destructive/5 text-destructive shadow-none">
              <CardContent className="py-4">
                <div className="flex items-start gap-3">
                  <AlertCircle size={16} className="mt-0.5 shrink-0" />
                  <div className="space-y-1">
                  {pageErrors.map((error) => (
                    <p key={error}>{error}</p>
                  ))}
                </div>
                </div>
              </CardContent>
            </Card>
          ) : null}

          <JournalEntryForm
            key={editingEntry?.id ?? 'create'}
            workTypes={workTypes}
            initialEntry={editingEntry}
            isSubmitting={isSubmitting}
            submitError={submitError}
            onSubmit={handleSubmit}
            onCancelEdit={stopEditing}
          />
        </div>

        <JournalEntriesTable
          entries={entries}
          isLoading={isEntriesLoading}
          editingEntryId={editingEntry?.id ?? null}
          deletingEntryId={deletingEntryId}
          workTypeLabels={workTypeLabels}
          onEdit={startEditing}
          onDelete={handleDelete}
        />
      </section>
    </main>
  )
}