import { ArrowDownUp } from 'lucide-react'

import type { SortDirection } from '@/shared/lib/sort-direction'
import { Button } from '@/shared/ui/button'

import { getSortDirectionLabel } from '../model/get-sort-direction-label'

type SortDirectionButtonProps = {
  sortDirection: SortDirection
  onToggleSort: () => void
}

export function SortDirectionButton({
  sortDirection,
  onToggleSort,
}: SortDirectionButtonProps) {
  return (
    <Button type="button" variant="outline" onClick={onToggleSort}>
      <ArrowDownUp size={14} className="mr-1" />
      {getSortDirectionLabel(sortDirection)}
    </Button>
  )
}