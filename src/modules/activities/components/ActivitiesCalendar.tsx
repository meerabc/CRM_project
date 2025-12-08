import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from "lucide-react";
import { Activity } from "@/types/activity";
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, parseISO, startOfWeek, endOfWeek, startOfDay, endOfDay, addDays, addWeeks, subWeeks, subDays, eachHourOfInterval, setHours, setMinutes } from "date-fns";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type CalendarView = "day" | "week" | "month";

interface ActivitiesCalendarProps {
  activities: Activity[];
  onActivityClick: (activity: Activity) => void;
  onDateChange?: (date: Date) => void;
  onEmptySlotClick?: (date: Date) => void;
}

export function ActivitiesCalendar({
  activities,
  onActivityClick,
  onDateChange,
  onEmptySlotClick,
}: ActivitiesCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [view, setView] = useState<CalendarView>("month");

  const goToPrevious = () => {
    if (view === "day") setCurrentDate(subDays(currentDate, 1));
    else if (view === "week") setCurrentDate(subWeeks(currentDate, 1));
    else setCurrentDate(subMonths(currentDate, 1));
  };

  const goToNext = () => {
    if (view === "day") setCurrentDate(addDays(currentDate, 1));
    else if (view === "week") setCurrentDate(addWeeks(currentDate, 1));
    else setCurrentDate(addMonths(currentDate, 1));
  };

  const goToToday = () => {
    setCurrentDate(new Date());
  };

  const getActivitiesForDay = (day: Date) => {
    return activities.filter((activity) => {
      const activityDate = activity.dueAt || activity.startAt;
      if (!activityDate) return false;
      return isSameDay(parseISO(activityDate), day);
    });
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case "CALL":
      case "call":
        return "bg-green-500";
      case "EMAIL":
      case "email":
        return "bg-purple-500";
      case "VISIT":
      case "meeting":
        return "bg-blue-500";
      case "TASK":
      case "action":
        return "bg-orange-500";
      default:
        return "bg-gray-500";
    }
  };

  // Render content based on view
  const renderMonthView = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd });

    return (
      <div className="grid grid-cols-7 gap-2">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
          <div key={day} className="text-center text-sm font-semibold text-muted-foreground py-2">
            {day}
          </div>
        ))}
        {days.map((day) => {
          const dayActivities = getActivitiesForDay(day);
          const isToday = isSameDay(day, new Date());

          return (
            <button
              key={day.toISOString()}
              onClick={() => onEmptySlotClick?.(day)}
              className={`min-h-[100px] p-2 border rounded-lg text-left ${
                !isSameMonth(day, currentDate) ? "bg-muted/30 text-muted-foreground" : "bg-background"
              } ${isToday ? "ring-2 ring-primary" : ""} hover:bg-muted/50 transition-colors`}
            >
              <div className="text-sm font-medium mb-1">{format(day, "d")}</div>
              <div className="space-y-1">
                {dayActivities.slice(0, 3).map((activity) => (
                  <div
                    key={activity.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      onActivityClick(activity);
                    }}
                    className={`w-full text-left px-2 py-1 rounded text-xs ${getActivityColor(
                      activity.type
                    )} text-white hover:opacity-80 transition-opacity truncate cursor-pointer`}
                  >
                    {activity.title}
                  </div>
                ))}
                {dayActivities.length > 3 && (
                  <div className="text-xs text-muted-foreground px-2">+{dayActivities.length - 3} more</div>
                )}
              </div>
            </button>
          );
        })}
      </div>
    );
  };

  const renderWeekView = () => {
    const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 });
    const weekEnd = endOfWeek(currentDate, { weekStartsOn: 1 });
    const days = eachDayOfInterval({ start: weekStart, end: weekEnd });
    const hours = Array.from({ length: 24 }, (_, i) => i);

    return (
      <div className="overflow-auto">
        <div className="grid grid-cols-8 gap-px bg-border">
          <div className="bg-background p-2 text-sm font-semibold">Time</div>
          {days.map((day) => (
            <div key={day.toISOString()} className="bg-background p-2 text-center">
              <div className="text-sm font-semibold">{format(day, "EEE")}</div>
              <div className="text-xs text-muted-foreground">{format(day, "MMM d")}</div>
            </div>
          ))}
          {hours.map((hour) => (
            <>
              <div key={`hour-${hour}`} className="bg-background p-2 text-xs text-muted-foreground text-right">
                {format(setHours(new Date(), hour), "ha")}
              </div>
              {days.map((day) => {
                const slotTime = setMinutes(setHours(day, hour), 0);
                const slotActivities = activities.filter((activity) => {
                  const activityDate = activity.dueAt || activity.startAt;
                  if (!activityDate) return false;
                  const actDate = parseISO(activityDate);
                  return isSameDay(actDate, day) && actDate.getHours() === hour;
                });

                return (
                  <button
                    key={`${day.toISOString()}-${hour}`}
                    onClick={() => onEmptySlotClick?.(slotTime)}
                    className="bg-background p-1 min-h-[60px] hover:bg-muted/50 transition-colors text-left"
                  >
                    {slotActivities.map((activity) => (
                      <div
                        key={activity.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          onActivityClick(activity);
                        }}
                        className={`text-xs px-2 py-1 rounded mb-1 ${getActivityColor(
                          activity.type
                        )} text-white hover:opacity-80 transition-opacity truncate cursor-pointer`}
                      >
                        {activity.title}
                      </div>
                    ))}
                  </button>
                );
              })}
            </>
          ))}
        </div>
      </div>
    );
  };

  const renderDayView = () => {
    const hours = Array.from({ length: 24 }, (_, i) => i);

    return (
      <div className="space-y-1">
        {hours.map((hour) => {
          const slotTime = setMinutes(setHours(currentDate, hour), 0);
          const slotActivities = activities.filter((activity) => {
            const activityDate = activity.dueAt || activity.startAt;
            if (!activityDate) return false;
            const actDate = parseISO(activityDate);
            return isSameDay(actDate, currentDate) && actDate.getHours() === hour;
          });

          return (
            <button
              key={hour}
              onClick={() => onEmptySlotClick?.(slotTime)}
              className="w-full flex gap-4 p-2 border rounded-lg hover:bg-muted/50 transition-colors text-left"
            >
              <div className="w-20 text-sm text-muted-foreground">{format(setHours(new Date(), hour), "h:mm a")}</div>
              <div className="flex-1 space-y-1">
                {slotActivities.map((activity) => (
                  <div
                    key={activity.id}
                    onClick={(e) => {
                      e.stopPropagation();
                      onActivityClick(activity);
                    }}
                    className={`px-3 py-2 rounded text-sm ${getActivityColor(
                      activity.type
                    )} text-white hover:opacity-80 transition-opacity cursor-pointer`}
                  >
                    {activity.title}
                  </div>
                ))}
              </div>
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <Card className="p-6">
      <div className="flex flex-col sm:flex-row gap-2 items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">
          {view === "day" && format(currentDate, "MMMM d, yyyy")}
          {view === "week" && `${format(startOfWeek(currentDate, { weekStartsOn: 1 }), "MMM d")} - ${format(endOfWeek(currentDate, { weekStartsOn: 1 }), "MMM d, yyyy")}`}
          {view === "month" && format(currentDate, "MMMM yyyy")}
        </h2>
        <div className="flex flex-col sm:flex-row gap-2 items-center">
          <Tabs value={view} onValueChange={(v) => setView(v as CalendarView)}>
            {/* Mobile Dropdown - visible on screens < 640px (sm) */}
            <div className="block sm:hidden">
              <Select value={view} onValueChange={(v) => setView(v as CalendarView)}>
                <SelectTrigger className="w-[150px]">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="day">Day</SelectItem>
                  <SelectItem value="week">Week</SelectItem>
                  <SelectItem value="month">Month</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Desktop Tabs - visible on screens >= 640px (sm) */}
            <TabsList className='hidden sm:grid w-full grid-cols-3'>
              <TabsTrigger value="day">Day</TabsTrigger>
              <TabsTrigger value="week">Week</TabsTrigger>
              <TabsTrigger value="month">Month</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className='flex gap-2'>
            <Button variant="outline" size="sm" onClick={goToToday}>
              <CalendarIcon className="h-4 w-4 mr-2" />
              Today
            </Button>
            <Button variant="outline" size="icon" onClick={goToPrevious}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={goToNext}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {view === "day" && renderDayView()}
      {view === "week" && renderWeekView()}
      {view === "month" && renderMonthView()}
    </Card>
  );
}
