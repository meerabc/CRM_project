import { useState } from "react";
import { Plus, Calendar as CalendarIcon, Search, ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import CalendarGrid from "@/modules/marketing/components/CalendarGrid";
import NewPostModal from "@/modules/marketing/components/NewPostModal";
import UpcomingPostsCarousel from "@/modules/marketing/components/UpcomingPostsCarousel";
import RenderRequestModal from "@/components/shared/RenderRequestModal";
import { socialChannels, statusFilters } from "@/modules/marketing/data/socialCalendarData";

export default function SocialCalendar() {
  const [viewMode, setViewMode] = useState<"month" | "week">("month");
  const [currentDate, setCurrentDate] = useState(new Date());
  const [showNewPostModal, setShowNewPostModal] = useState(false);
  const [renderModalOpen, setRenderModalOpen] = useState(false);
  const [selectedChannels, setSelectedChannels] = useState<string[]>(
    socialChannels.map((ch) => ch.id)
  );
  const [selectedStatuses, setSelectedStatuses] = useState<string[]>(
    statusFilters.map((st) => st.id)
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(true);

  const toggleChannel = (channelId: string) => {
    setSelectedChannels((prev) =>
      prev.includes(channelId)
        ? prev.filter((id) => id !== channelId)
        : [...prev, channelId]
    );
  };

  const toggleStatus = (statusId: string) => {
    setSelectedStatuses((prev) =>
      prev.includes(statusId)
        ? prev.filter((id) => id !== statusId)
        : [...prev, statusId]
    );
  };

  const goToPrevious = () => {
    const newDate = new Date(currentDate);
    if (viewMode === "month") {
      newDate.setMonth(newDate.getMonth() - 1);
    } else {
      newDate.setDate(newDate.getDate() - 7);
    }
    setCurrentDate(newDate);
  };

  const goToNext = () => {
    const newDate = new Date(currentDate);
    if (viewMode === "month") {
      newDate.setMonth(newDate.getMonth() + 1);
    } else {
      newDate.setDate(newDate.getDate() + 7);
    }
    setCurrentDate(newDate);
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const getDateLabel = () => {
    if (viewMode === "month") {
      return currentDate.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      });
    }
    return `Week of ${currentDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <CalendarIcon className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Social Calendar</h1>
          </div>
          <p className="text-muted-foreground mt-1">
            Plan and schedule posts across all connected social channels.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setRenderModalOpen(true)}>
            <Sparkles className="h-4 w-4 mr-2" />
            Create Render Post
          </Button>
          <Button onClick={() => setShowNewPostModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            New Post
          </Button>
        </div>
      </div>

      <div className="flex gap-6">
        {/* Left Sidebar - Filters */}
        <Card className="w-64 p-4 h-fit flex-shrink-0">
          <Collapsible open={filtersOpen} onOpenChange={setFiltersOpen}>
            <CollapsibleTrigger className="w-full">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-foreground">Filters</h3>
              </div>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="space-y-6">
                {/* Search */}
                <div className="space-y-2">
                  <Label className="text-sm text-muted-foreground">Search Posts</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-9"
                    />
                  </div>
                </div>

                {/* Channel Filters */}
                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-foreground">Channels</Label>
                  {socialChannels.map((channel) => (
                    <div key={channel.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={channel.id}
                        checked={selectedChannels.includes(channel.id)}
                        onCheckedChange={() => toggleChannel(channel.id)}
                      />
                      <Label
                        htmlFor={channel.id}
                        className="flex items-center gap-2 cursor-pointer font-normal"
                      >
                        <channel.icon className="h-4 w-4" style={{ color: channel.color }} />
                        <span>{channel.name}</span>
                      </Label>
                    </div>
                  ))}
                </div>

                {/* Status Filters */}
                <div className="space-y-3">
                  <Label className="text-sm font-semibold text-foreground">Status</Label>
                  {statusFilters.map((status) => (
                    <div key={status.id} className="flex items-center space-x-2">
                      <Checkbox
                        id={status.id}
                        checked={selectedStatuses.includes(status.id)}
                        onCheckedChange={() => toggleStatus(status.id)}
                      />
                      <Label
                        htmlFor={status.id}
                        className="flex items-center gap-2 cursor-pointer font-normal"
                      >
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: status.color }}
                        />
                        <span>{status.label}</span>
                      </Label>
                    </div>
                  ))}
                </div>
              </div>
            </CollapsibleContent>
          </Collapsible>
        </Card>

        {/* Main Calendar Area */}
        <div className="flex-1 space-y-4">
          {/* Calendar Controls */}
          <Card className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button variant="outline" size="sm" onClick={goToPrevious}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm" onClick={goToToday}>
                  Today
                </Button>
                <Button variant="outline" size="sm" onClick={goToNext}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <span className="font-semibold text-lg text-foreground ml-2">
                  {getDateLabel()}
                </span>
              </div>

              <div className="flex gap-2">
                <Button
                  variant={viewMode === "month" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("month")}
                >
                  Month
                </Button>
                <Button
                  variant={viewMode === "week" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setViewMode("week")}
                >
                  Week
                </Button>
              </div>
            </div>
          </Card>

          {/* Calendar Grid */}
          <CalendarGrid
            viewMode={viewMode}
            currentDate={currentDate}
            selectedChannels={selectedChannels}
            selectedStatuses={selectedStatuses}
            searchQuery={searchQuery}
          />

          {/* Upcoming Posts Timeline */}
          <UpcomingPostsCarousel
            selectedChannels={selectedChannels}
            selectedStatuses={selectedStatuses}
          />
        </div>
      </div>

      {/* New Post Modal */}
      <NewPostModal open={showNewPostModal} onOpenChange={setShowNewPostModal} />

      {/* Render Request Modal */}
      <RenderRequestModal 
        open={renderModalOpen} 
        onOpenChange={setRenderModalOpen}
        defaultContext="Social media render content"
      />
    </div>
  );
}
