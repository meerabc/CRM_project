import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AnalyticsFilters, DateRangePreset } from "../types/analytics";
import { Calendar as CalendarIcon, X } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface AnalyticsFiltersProps {
  filters: AnalyticsFilters;
  onChange: (filters: AnalyticsFilters) => void;
}

export default function AnalyticsFiltersComponent({ filters, onChange }: AnalyticsFiltersProps) {
  const updateDateRange = (preset: DateRangePreset) => {
    onChange({
      ...filters,
      dateRange: { preset, from: undefined, to: undefined },
    });
  };

  const clearAllFilters = () => {
    onChange({
      dateRange: { preset: "month" },
      projectIds: undefined,
      constructionStatus: undefined,
      leadSources: undefined,
      opportunityStages: undefined,
    });
  };

  const hasActiveFilters = 
    filters.projectIds?.length || 
    filters.constructionStatus?.length || 
    filters.leadSources?.length || 
    filters.opportunityStages?.length;

  return (
    <div className="bg-card rounded-lg border p-4 space-y-4">
      <div className="flex flex-wrap gap-3 items-center">
        {/* Date Range Preset */}
        <Select value={filters.dateRange.preset} onValueChange={(v) => updateDateRange(v as DateRangePreset)}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="today">Today</SelectItem>
            <SelectItem value="week">This Week</SelectItem>
            <SelectItem value="month">This Month</SelectItem>
            <SelectItem value="quarter">This Quarter</SelectItem>
            <SelectItem value="year">This Year</SelectItem>
            <SelectItem value="custom">Custom Range</SelectItem>
          </SelectContent>
        </Select>

        {/* Custom Date Range */}
        {filters.dateRange.preset === "custom" && (
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className={cn("w-[280px] justify-start text-left font-normal")}>
                <CalendarIcon className="mr-2 h-4 w-4" />
                {filters.dateRange.from && filters.dateRange.to
                  ? `${format(new Date(filters.dateRange.from), "MMM d")} - ${format(new Date(filters.dateRange.to), "MMM d, yyyy")}`
                  : "Pick date range"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="range"
                selected={{
                  from: filters.dateRange.from ? new Date(filters.dateRange.from) : undefined,
                  to: filters.dateRange.to ? new Date(filters.dateRange.to) : undefined,
                }}
                onSelect={(range) => {
                  onChange({
                    ...filters,
                    dateRange: {
                      preset: "custom",
                      from: range?.from?.toISOString(),
                      to: range?.to?.toISOString(),
                    },
                  });
                }}
                initialFocus
                className="pointer-events-auto"
              />
            </PopoverContent>
          </Popover>
        )}

        {/* Clear Filters */}
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearAllFilters} className="gap-1">
            <X className="h-4 w-4" />
            Clear Filters
          </Button>
        )}
      </div>
    </div>
  );
}
