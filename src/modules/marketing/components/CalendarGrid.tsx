import { useMemo } from "react";
import { Card } from "@/components/ui/card";
import PostCard from "./PostCard";
import { mockPosts, type SocialPost } from "../data/socialCalendarData";

type CalendarGridProps = {
  viewMode: "month" | "week";
  currentDate: Date;
  selectedChannels: string[];
  selectedStatuses: string[];
  searchQuery: string;
};

export default function CalendarGrid({
  viewMode,
  currentDate,
  selectedChannels,
  selectedStatuses,
  searchQuery,
}: CalendarGridProps) {
  const filteredPosts = useMemo(() => {
    return mockPosts.filter((post) => {
      const channelMatch = post.channels.some((ch) => selectedChannels.includes(ch));
      const statusMatch = selectedStatuses.includes(post.status);
      const searchMatch =
        searchQuery === "" ||
        post.text.toLowerCase().includes(searchQuery.toLowerCase());
      return channelMatch && statusMatch && searchMatch;
    });
  }, [selectedChannels, selectedStatuses, searchQuery]);

  const getDaysInView = () => {
    const days: Date[] = [];

    if (viewMode === "month") {
      const year = currentDate.getFullYear();
      const month = currentDate.getMonth();
      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);
      const startingDayOfWeek = firstDay.getDay();

      // Add days from previous month
      for (let i = startingDayOfWeek - 1; i >= 0; i--) {
        const day = new Date(year, month, -i);
        days.push(day);
      }

      // Add days of current month
      for (let i = 1; i <= lastDay.getDate(); i++) {
        days.push(new Date(year, month, i));
      }

      // Add days from next month to complete grid
      const remainingDays = 42 - days.length; // 6 weeks * 7 days
      for (let i = 1; i <= remainingDays; i++) {
        days.push(new Date(year, month + 1, i));
      }
    } else {
      // Week view - 7 days starting from Sunday of the current week
      const dayOfWeek = currentDate.getDay();
      const startOfWeek = new Date(currentDate);
      startOfWeek.setDate(currentDate.getDate() - dayOfWeek);

      for (let i = 0; i < 7; i++) {
        const day = new Date(startOfWeek);
        day.setDate(startOfWeek.getDate() + i);
        days.push(day);
      }
    }

    return days;
  };

  const getPostsForDay = (date: Date): SocialPost[] => {
    return filteredPosts.filter((post) => {
      const postDate = new Date(post.date);
      return (
        postDate.getDate() === date.getDate() &&
        postDate.getMonth() === date.getMonth() &&
        postDate.getFullYear() === date.getFullYear()
      );
    });
  };

  const isCurrentMonth = (date: Date) => {
    return date.getMonth() === currentDate.getMonth();
  };

  const isToday = (date: Date) => {
    const today = new Date();
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const days = getDaysInView();
  const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  return (
    <Card className="p-4">
      <div className="grid grid-cols-7 gap-2">
        {/* Week day headers */}
        {weekDays.map((day) => (
          <div
            key={day}
            className="text-center text-sm font-semibold text-muted-foreground py-2 border-b"
          >
            {day}
          </div>
        ))}

        {/* Calendar days */}
        {days.map((date, index) => {
          const postsForDay = getPostsForDay(date);
          const isCurrentMonthDay = isCurrentMonth(date);
          const isTodayDay = isToday(date);

          return (
            <div
              key={index}
              className={`min-h-32 border rounded-lg p-2 space-y-2 ${
                !isCurrentMonthDay ? "bg-muted/30" : "bg-card"
              } ${isTodayDay ? "ring-2 ring-primary" : ""}`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-sm font-medium ${
                    !isCurrentMonthDay ? "text-muted-foreground" : "text-foreground"
                  } ${isTodayDay ? "bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center" : ""}`}
                >
                  {date.getDate()}
                </span>
                {postsForDay.length > 0 && (
                  <span className="text-xs text-muted-foreground">
                    {postsForDay.length}
                  </span>
                )}
              </div>

              <div className="space-y-1">
                {postsForDay.map((post) => (
                  <PostCard key={post.id} post={post} compact />
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
