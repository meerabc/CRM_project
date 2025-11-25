import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import PostCard from "./PostCard";
import { mockPosts } from "../data/socialCalendarData";
import { useMemo } from "react";

type UpcomingPostsCarouselProps = {
  selectedChannels: string[];
  selectedStatuses: string[];
};

export default function UpcomingPostsCarousel({
  selectedChannels,
  selectedStatuses,
}: UpcomingPostsCarouselProps) {
  const upcomingPosts = useMemo(() => {
    const now = new Date();
    return mockPosts
      .filter((post) => {
        const postDate = new Date(post.date);
        const isFuture = postDate > now;
        const channelMatch = post.channels.some((ch) => selectedChannels.includes(ch));
        const statusMatch = selectedStatuses.includes(post.status);
        return isFuture && channelMatch && statusMatch && post.status === "scheduled";
      })
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
      .slice(0, 4);
  }, [selectedChannels, selectedStatuses]);

  if (upcomingPosts.length === 0) {
    return null;
  }

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">Upcoming Posts</h3>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" className="h-8 w-8">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button variant="outline" size="icon" className="h-8 w-8">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {upcomingPosts.map((post) => (
          <div key={post.id} className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">
              {new Date(post.date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </p>
            <PostCard post={post} />
          </div>
        ))}
      </div>
    </Card>
  );
}
