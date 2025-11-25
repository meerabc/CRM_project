import { Bot, Phone, MessageSquare, MoreVertical, Activity } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNavigate } from "react-router-dom";

interface AgentCardProps {
  agent: {
    id: string;
    name: string;
    type: "voice" | "chat";
    project?: string;
    status: "active" | "paused";
    conversations: number;
    lastActivity: string;
  };
  onEdit: (id: string) => void;
  onDuplicate: (id: string) => void;
  onViewLogs: (id: string) => void;
  onDisable: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function AgentCard({
  agent,
  onEdit,
  onDuplicate,
  onViewLogs,
  onDisable,
  onDelete,
}: AgentCardProps) {
  const navigate = useNavigate();

  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
              {agent.type === "voice" ? (
                <Phone className="h-6 w-6 text-primary" />
              ) : (
                <MessageSquare className="h-6 w-6 text-primary" />
              )}
            </div>
            <div>
              <h3 className="font-semibold text-foreground">{agent.name}</h3>
              <p className="text-sm text-muted-foreground capitalize">
                {agent.type} Agent
              </p>
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <MoreVertical className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => onEdit(agent.id)}>
                Edit Agent
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDuplicate(agent.id)}>
                Duplicate
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onViewLogs(agent.id)}>
                View Logs
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => onDisable(agent.id)}>
                {agent.status === "active" ? "Disable" : "Enable"}
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => onDelete(agent.id)}
                className="text-destructive"
              >
                Delete
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        <div className="space-y-3">
          {agent.project && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Project:</span>
              <span className="font-medium text-foreground">{agent.project}</span>
            </div>
          )}

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Status:</span>
            <Badge variant={agent.status === "active" ? "default" : "secondary"}>
              {agent.status}
            </Badge>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Conversations:</span>
            <span className="font-medium text-foreground">{agent.conversations}</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Last Activity:</span>
            <span className="text-foreground">{agent.lastActivity}</span>
          </div>
        </div>

        <Button
          className="w-full mt-4"
          variant="outline"
          onClick={() => navigate(`/marketing/ai-agents/${agent.id}`)}
        >
          <Activity className="h-4 w-4 mr-2" />
          Manage Agent
        </Button>
      </CardContent>
    </Card>
  );
}
