import { Filter } from "lucide-react";

import type { SortDirection } from "@/shared/lib/sort-direction";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { DatePicker } from "@/shared/ui/date-picker";

type JournalFiltersProps = {
  selectedDate: string;
  sortDirection: SortDirection;
  isDateValid: boolean;
  resultsCount: number;
  isLoading: boolean;
  onDateChange: (value: string) => void;
  onResetDate: () => void;
  onToggleSort: () => void;
};

export function JournalFilters({
  selectedDate,
  sortDirection,
  onDateChange,
  onResetDate,
  onToggleSort,
}: JournalFiltersProps) {
  return (
    <Card size="sm">
      <CardHeader className="gap-3">
        <CardTitle className="flex items-center gap-2 text-sm">
          <Filter size={14} />
          Фильтры
        </CardTitle>
      </CardHeader>

      <CardContent className="flex items-center justify-between gap-4 flex-wrap">
        <div className="flex items-center gap-2">
          <DatePicker
            value={selectedDate}
            onChange={onDateChange}
            placeholder="Выберите дату фильтра"
          />

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onResetDate}
          >
            Сбросить дату
          </Button>
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onToggleSort}
        >
          {sortDirection === "desc" ? "Сначала новые" : "Сначала старые"}
        </Button>
      </CardContent>
    </Card>
  );
}
