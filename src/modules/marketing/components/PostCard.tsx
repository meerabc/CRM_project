import { MoreVertical, Image as ImageIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { type SocialPost, socialChannels } from "../data/socialCalendarData";

type PostCardProps = {
  post: SocialPost;
  compact?: boolean;
};

export default function PostCard({ post, compact = false }: PostCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400";
      case "draft":
        return "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400";
      case "published":
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
      default:
        return "bg-muted text-muted-foreground";
    }
  };

  const activeChannels = socialChannels.filter((ch) =>
    post.channels.includes(ch.id)
  );

  if (compact) {
    return (
      <Tooltip>
        <TooltipTrigger asChild>
          <div className="bg-accent/20 hover:bg-accent/30 rounded p-1.5 cursor-pointer transition-colors border border-border">
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className="text-xs font-medium text-foreground">{post.time}</span>
              <div className="flex -space-x-1">
                {activeChannels.slice(0, 2).map((channel) => (
                  <channel.icon
                    key={channel.id}
                    className="h-3 w-3"
                    style={{ color: channel.color }}
                  />
                ))}
                {activeChannels.length > 2 && (
                  <span className="text-xs text-muted-foreground">
                    +{activeChannels.length - 2}
                  </span>
                )}
              </div>
            </div>
            {post.mediaUrl && (
              <ImageIcon className="h-3 w-3 text-muted-foreground mb-1" />
            )}
            <p className="text-xs text-muted-foreground line-clamp-2">{post.text}</p>
          </div>
        </TooltipTrigger>
        <TooltipContent side="right" className="max-w-xs">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              {activeChannels.map((channel) => (
                <channel.icon
                  key={channel.id}
                  className="h-4 w-4"
                  style={{ color: channel.color }}
                />
              ))}
            </div>
            <p className="text-sm font-medium">{post.time}</p>
            <p className="text-sm">{post.text}</p>
            <div className={`text-xs px-2 py-1 rounded-full inline-block ${getStatusColor(post.status)}`}>
              {post.status}
            </div>
          </div>
        </TooltipContent>
      </Tooltip>
    );
  }

  return (
    <div className="bg-card rounded-lg border p-3 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 space-y-2">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-1">
              {activeChannels.map((channel) => (
                <div
                  key={channel.id}
                  className="bg-background rounded-full p-1 border"
                >
                  <channel.icon
                    className="h-3 w-3"
                    style={{ color: channel.color }}
                  />
                </div>
              ))}
            </div>
            <span className="text-sm font-medium text-foreground">{post.time}</span>
            <div className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(post.status)}`}>
              {post.status}
            </div>
          </div>

          {post.mediaUrl && (
            <div className="w-full h-20 bg-muted rounded flex items-center justify-center">
              <ImageIcon className="h-6 w-6 text-muted-foreground" />
            </div>
          )}

          <p className="text-sm text-foreground line-clamp-2">{post.text}</p>
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-6 w-6">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>Edit</DropdownMenuItem>
            <DropdownMenuItem>Duplicate</DropdownMenuItem>
            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
