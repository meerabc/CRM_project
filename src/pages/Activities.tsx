import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Calendar as CalendarIcon, Phone, Mail, MessageSquare, FileText, Filter, LayoutList, LayoutGrid, CalendarDays, Eye, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Activity } from "@/types/activity";
import { listActivities } from "@/services/activitiesService";
import { format, parseISO, isWithinInterval, startOfDay, endOfDay } from "date-fns";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NewActivityModal } from "@/modules/activities/components/NewActivityModal";
import { ActivitiesCalendar } from "@/modules/activities/components/ActivitiesCalendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { ActivityDetailDrawer } from "@/components/activity/ActivityDetailDrawer";

const iconMap: Record<string, any> = {
  call: Phone,
  email: Mail,
  meeting: Calendar,
  action: FileText,
  note: MessageSquare,
  stage_change: FileText,
  CALL: Phone,
  EMAIL: Mail,
  VISIT: Calendar,
  TASK: FileText,
};

const iconColors: Record<string, string> = {
  meeting: "text-blue-600 bg-blue-50",
  call: "text-green-600 bg-green-50",
  email: "text-purple-600 bg-purple-50",
  action: "text-accent bg-accent/10",
  note: "text-orange-600 bg-orange-50",
  stage_change: "text-primary bg-primary/10",
  CALL: "text-green-600 bg-green-50",
  EMAIL: "text-purple-600 bg-purple-50",
  VISIT: "text-blue-600 bg-blue-50",
  TASK: "text-orange-600 bg-orange-50",
};

const statusColors: Record<string, string> = {
  OPEN: "bg-blue-100 text-blue-800",
  COMPLETED: "bg-green-100 text-green-800",
  CANCELED: "bg-gray-100 text-gray-800",
};

// Mock assignees for filter
const mockAssignees = [
  { id: "1", name: "John Doe" },
  { id: "2", name: "Jane Smith" },
  { id: "3", name: "Mike Johnson" },
];

export default function Activities() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [relatedTypeFilter, setRelatedTypeFilter] = useState<string>("all");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [assigneeFilter, setAssigneeFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [dateRange, setDateRange] = useState<{ from?: Date; to?: Date }>({});
  const [viewMode, setViewMode] = useState<"list" | "cards" | "calendar">("list");
  const [newActivityOpen, setNewActivityOpen] = useState(false);
  const [detailDrawerOpen, setDetailDrawerOpen] = useState(false);
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [editActivityId, setEditActivityId] = useState<string | null>(null);
  const [newActivityDefaultDate, setNewActivityDefaultDate] = useState<Date | null>(null);

  useEffect(() => {
    loadActivities();
  }, [typeFilter, relatedTypeFilter, statusFilter, assigneeFilter, priorityFilter, dateRange]);

  const loadActivities = async () => {
    setLoading(true);
    try {
      const filters: any = {};
      if (typeFilter !== "all") filters.type = typeFilter;
      if (relatedTypeFilter !== "all") filters.relatedType = relatedTypeFilter;
      
      const data = await listActivities(filters);
      
      // Filter by status, assignee, and date range locally
      let filtered = data;
      if (statusFilter !== "all") {
        filtered = filtered.filter((a) => a.status === statusFilter);
      }
      if (assigneeFilter !== "all") {
        filtered = filtered.filter((a) => a.assigneeId === assigneeFilter);
      }
      if (priorityFilter !== "all") {
        filtered = filtered.filter((a) => a.priority === priorityFilter);
      }
      if (dateRange.from || dateRange.to) {
        filtered = filtered.filter((a) => {
          const activityDate = a.dueAt || a.startAt;
          if (!activityDate) return false;
          const date = parseISO(activityDate);
          
          if (dateRange.from && dateRange.to) {
            return isWithinInterval(date, { 
              start: startOfDay(dateRange.from), 
              end: endOfDay(dateRange.to) 
            });
          } else if (dateRange.from) {
            return date >= startOfDay(dateRange.from);
          } else if (dateRange.to) {
            return date <= endOfDay(dateRange.to);
          }
          return true;
        });
      }
      
      setActivities(filtered);
    } catch (error) {
      console.error("Failed to load activities:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleActivityClick = (activity: Activity) => {
    setSelectedActivity(activity);
    setDetailDrawerOpen(true);
  };

  const handleEditFromDrawer = (activity: Activity) => {
    setDetailDrawerOpen(false);
    setEditActivityId(activity.id);
    setNewActivityOpen(true);
  };

  const handleEmptySlotClick = (date: Date) => {
    setNewActivityDefaultDate(date);
    setEditActivityId(null);
    setNewActivityOpen(true);
  };

  const handleModalClose = (open: boolean) => {
    setNewActivityOpen(open);
    if (!open) {
      setEditActivityId(null);
      setNewActivityDefaultDate(null);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Activities</h1>
          <p className="text-muted-foreground mt-1">Track all client interactions and tasks</p>
        </div>
        <Button className="bg-primary hover:bg-primary/90 self-end sm:self-auto" onClick={() => setNewActivityOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Activity
        </Button>
      </div>

      {/* Filters & View Toggle */}
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <div className="flex gap-4 items-center flex-wrap">
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm text-muted-foreground">Filters:</span>
          </div>
          <Select value={typeFilter} onValueChange={setTypeFilter}>
            <SelectTrigger className="flex-1 min-w-[140px]">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Types</SelectItem>
              <SelectItem value="CALL">Calls</SelectItem>
              <SelectItem value="EMAIL">Emails</SelectItem>
              <SelectItem value="VISIT">Visits</SelectItem>
              <SelectItem value="TASK">Tasks</SelectItem>
            </SelectContent>
          </Select>
          <Select value={relatedTypeFilter} onValueChange={setRelatedTypeFilter}>
            <SelectTrigger className="flex-1 min-w-[140px]">
              <SelectValue placeholder="Related To" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Projects</SelectItem>
              <SelectItem value="Opportunity">Opportunities</SelectItem>
              <SelectItem value="Unit">Units</SelectItem>
            </SelectContent>
          </Select>
          <Select value={assigneeFilter} onValueChange={setAssigneeFilter}>
            <SelectTrigger className="flex-1 min-w-[140px]">
              <SelectValue placeholder="Assignee" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Assignees</SelectItem>
              {mockAssignees.map((assignee) => (
                <SelectItem key={assignee.id} value={assignee.id}>
                  {assignee.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="flex-1 min-w-[140px]">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="OPEN">Open</SelectItem>
              <SelectItem value="COMPLETED">Completed</SelectItem>
              <SelectItem value="CANCELED">Canceled</SelectItem>
            </SelectContent>
          </Select>
          <Select value={priorityFilter} onValueChange={setPriorityFilter}>
            <SelectTrigger className="flex-1 min-w-[140px]">
              <SelectValue placeholder="Priority" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Priorities</SelectItem>
              <SelectItem value="High">High</SelectItem>
              <SelectItem value="Medium">Medium</SelectItem>
              <SelectItem value="Low">Low</SelectItem>
            </SelectContent>
          </Select>
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" className={cn("w-[200px] justify-start text-left font-normal", !dateRange.from && !dateRange.to && "text-muted-foreground")}>
                <CalendarIcon className="mr-2 h-4 w-4" />
                {dateRange.from ? (
                  dateRange.to ? (
                    <>
                      {format(dateRange.from, "MMM d")} - {format(dateRange.to, "MMM d, yyyy")}
                    </>
                  ) : (
                    format(dateRange.from, "MMM d, yyyy")
                  )
                ) : (
                  <span>Pick a date range</span>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                initialFocus
                mode="range"
                defaultMonth={dateRange.from}
                selected={{ from: dateRange.from, to: dateRange.to }}
                onSelect={(range) => setDateRange({ from: range?.from, to: range?.to })}
                numberOfMonths={2}
                className="pointer-events-auto"
              />
            </PopoverContent>
          </Popover>
          {(dateRange.from || dateRange.to) && (
            <Button variant="ghost" size="sm" onClick={() => setDateRange({})}>
              <X className="h-4 w-4 mr-1" />
              Clear dates
            </Button>
          )}
        </div>

        <Tabs value={viewMode} onValueChange={(v: any) => setViewMode(v)}>
          {/* Mobile Dropdown - visible on screens < 640px (sm) */}
          <div className="block sm:hidden">
            <Select value={viewMode} onValueChange={(v: any) => setViewMode(v)}>
              <SelectTrigger className="w-[288px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="list">List</SelectItem>
                <SelectItem value="cards">Cards</SelectItem>
                <SelectItem value="calendar">Calendar</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Desktop Tabs - visible on screens >= 640px (sm) */}
          <TabsList className="hidden sm:grid w-full grid-cols-3">
            <TabsTrigger value="list">
              <LayoutList className="h-4 w-4 mr-2" />
              List
            </TabsTrigger>
            <TabsTrigger value="cards">
              <LayoutGrid className="h-4 w-4 mr-2" />
              Cards
            </TabsTrigger>
            <TabsTrigger value="calendar">
              <CalendarDays className="h-4 w-4 mr-2" />
              Calendar
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {loading ? (
        <p className="text-muted-foreground text-center py-8">Loading activities...</p>
      ) : activities.length === 0 ? (
        <p className="text-muted-foreground text-center py-8">No activities found</p>
      ) : (
        <>
          {/* List View */}
          {viewMode === "list" && (
            <Card>
              <div className="divide-y">
                {activities.map((activity) => {
                  const Icon = iconMap[activity.type] || FileText;
                  const dueDate = activity.dueAt || activity.startAt;
                  
                  return (
                    <button
                      key={activity.id}
                      onClick={() => handleActivityClick(activity)}
                      className="w-full p-4 hover:bg-muted/50 transition-colors text-left"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`p-2 rounded-lg ${iconColors[activity.type]}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-medium truncate">{activity.title}</h4>
                            {activity.status && (
                              <Badge className={statusColors[activity.status]}>
                                {activity.status}
                              </Badge>
                            )}
                          </div>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            {dueDate && (
                              <span>
                                Due: {format(parseISO(dueDate), "MMM dd, yyyy HH:mm")}
                              </span>
                            )}
                            {activity.assigneeName && (
                              <span>Assigned to: {activity.assigneeName}</span>
                            )}
                            <Badge variant="outline" className="text-xs">
                              {activity.relatedType}
                            </Badge>
                          </div>
                        </div>

                        <Eye className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </Card>
          )}

          {/* Cards View */}
          {viewMode === "cards" && (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {activities.map((activity) => {
                const Icon = iconMap[activity.type] || FileText;
                const dueDate = activity.dueAt || activity.startAt;
                
                return (
                  <Card
                    key={activity.id}
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => handleActivityClick(activity)}
                  >
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <div className={`p-2 rounded-lg ${iconColors[activity.type]}`}>
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <CardTitle className="text-base">{activity.title}</CardTitle>
                            {activity.assigneeName && (
                              <p className="text-sm text-muted-foreground mt-1">
                                {activity.assigneeName}
                              </p>
                            )}
                          </div>
                        </div>
                        {activity.status && (
                          <Badge className={statusColors[activity.status]} variant="secondary">
                            {activity.status}
                          </Badge>
                        )}
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      {activity.notes && (
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {activity.notes}
                        </p>
                      )}
                      {dueDate && (
                        <div className="flex items-center justify-between text-sm pt-2 border-t">
                          <span className="text-muted-foreground">Due:</span>
                          <span className="font-medium">
                            {format(parseISO(dueDate), "MMM dd, HH:mm")}
                          </span>
                        </div>
                      )}
                      <Badge variant="outline" className="text-xs">
                        {activity.relatedType}
                      </Badge>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}

          {/* Calendar View */}
          {viewMode === "calendar" && (
            <ActivitiesCalendar
              activities={activities}
              onActivityClick={handleActivityClick}
              onEmptySlotClick={handleEmptySlotClick}
            />
          )}
        </>
      )}

      <NewActivityModal
        open={newActivityOpen}
        onOpenChange={handleModalClose}
        onSuccess={loadActivities}
        editActivityId={editActivityId}
        defaultDate={newActivityDefaultDate}
      />

      <ActivityDetailDrawer
        activity={selectedActivity}
        open={detailDrawerOpen}
        onOpenChange={setDetailDrawerOpen}
        onEdit={handleEditFromDrawer}
      />
    </div>
  );
}
