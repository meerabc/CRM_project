import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Badge } from "@/components/ui/badge";
import { Filter, X } from "lucide-react";
import { useState } from "react";

interface MarketingFiltersProps {
  filters: any;
  onChange: (filters: any) => void;
}

export default function MarketingFilters({ filters, onChange }: MarketingFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const clearAllFilters = () => {
    onChange({
      dateRange: "30",
      projects: [],
      sources: [],
      campaigns: [],
      funnels: [],
      landingPages: [],
      aiAgents: [],
    });
  };

  const hasActiveFilters =
    filters.projects?.length ||
    filters.sources?.length ||
    filters.campaigns?.length ||
    filters.funnels?.length ||
    filters.landingPages?.length ||
    filters.aiAgents?.length;

  return (
    <div className="bg-card rounded-lg border p-4 space-y-4">
      <div className="flex flex-wrap gap-3 items-center">
        {/* Date Range */}
        <Select value={filters.dateRange} onValueChange={(v) => onChange({ ...filters, dateRange: v })}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Select period" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">Today</SelectItem>
            <SelectItem value="7">Last 7 days</SelectItem>
            <SelectItem value="30">Last 30 days</SelectItem>
            <SelectItem value="90">Last 90 days</SelectItem>
            <SelectItem value="custom">Custom Range</SelectItem>
          </SelectContent>
        </Select>

        {/* Expand/Collapse More Filters */}
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsExpanded(!isExpanded)}
          className="gap-2"
        >
          <Filter className="h-4 w-4" />
          {isExpanded ? "Hide Filters" : "More Filters"}
          {hasActiveFilters && (
            <Badge variant="secondary" className="ml-1">
              {[
                filters.projects?.length,
                filters.sources?.length,
                filters.campaigns?.length,
                filters.funnels?.length,
                filters.landingPages?.length,
                filters.aiAgents?.length,
              ].reduce((a, b) => a + b, 0)}
            </Badge>
          )}
        </Button>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <Button variant="ghost" size="sm" onClick={clearAllFilters} className="gap-1">
            <X className="h-4 w-4" />
            Clear All
          </Button>
        )}
      </div>

      {/* Expanded Filters */}
      {isExpanded && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t">
          {/* Projects */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="justify-start">
                Projects
                {filters.projects?.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {filters.projects.length}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-3">
              <div className="space-y-2">
                <p className="text-sm font-medium">Select Projects</p>
                <p className="text-xs text-muted-foreground">(UI placeholder)</p>
              </div>
            </PopoverContent>
          </Popover>

          {/* Lead Sources */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="justify-start">
                Lead Sources
                {filters.sources?.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {filters.sources.length}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-3">
              <div className="space-y-2">
                <p className="text-sm font-medium">Select Sources</p>
                <div className="space-y-1 text-xs text-muted-foreground">
                  <div>• Google Ads</div>
                  <div>• Meta Ads</div>
                  <div>• LinkedIn</div>
                  <div>• Organic</div>
                  <div>• Referral</div>
                </div>
              </div>
            </PopoverContent>
          </Popover>

          {/* Campaigns */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="justify-start">
                Campaigns
                {filters.campaigns?.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {filters.campaigns.length}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-3">
              <div className="space-y-2">
                <p className="text-sm font-medium">Select Campaigns</p>
                <p className="text-xs text-muted-foreground">(UI placeholder)</p>
              </div>
            </PopoverContent>
          </Popover>

          {/* Funnels */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="justify-start">
                Funnels
                {filters.funnels?.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {filters.funnels.length}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-3">
              <div className="space-y-2">
                <p className="text-sm font-medium">Select Funnels</p>
                <p className="text-xs text-muted-foreground">(UI placeholder)</p>
              </div>
            </PopoverContent>
          </Popover>

          {/* Landing Pages */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="justify-start">
                Landing Pages
                {filters.landingPages?.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {filters.landingPages.length}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-3">
              <div className="space-y-2">
                <p className="text-sm font-medium">Select Pages</p>
                <p className="text-xs text-muted-foreground">(UI placeholder)</p>
              </div>
            </PopoverContent>
          </Popover>

          {/* AI Agents */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="justify-start">
                AI Agents
                {filters.aiAgents?.length > 0 && (
                  <Badge variant="secondary" className="ml-2">
                    {filters.aiAgents.length}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-3">
              <div className="space-y-2">
                <p className="text-sm font-medium">Select AI Agents</p>
                <p className="text-xs text-muted-foreground">(UI placeholder)</p>
              </div>
            </PopoverContent>
          </Popover>

          {/* Area/City */}
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className="justify-start">
                Area / City
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-[200px] p-3">
              <div className="space-y-2">
                <p className="text-sm font-medium">Geographic Filter</p>
                <p className="text-xs text-muted-foreground">(UI placeholder)</p>
              </div>
            </PopoverContent>
          </Popover>

          {/* Device Type */}
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Device Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Devices</SelectItem>
              <SelectItem value="desktop">Desktop</SelectItem>
              <SelectItem value="mobile">Mobile</SelectItem>
              <SelectItem value="tablet">Tablet</SelectItem>
            </SelectContent>
          </Select>
        </div>
      )}
    </div>
  );
}
