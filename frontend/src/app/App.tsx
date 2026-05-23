import { AppProviders } from '@/app/providers'
import { JournalPage } from '@/pages/journal'

export function App() {
  return (
    <AppProviders>
      <JournalPage />
    </AppProviders>
  )
}