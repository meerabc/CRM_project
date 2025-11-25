import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import {
  Tag,
  Minus,
  TrendingUp,
  UserPlus,
  CheckSquare,
  Bell,
  StickyNote,
  Mail,
  MessageSquare,
  Send,
  Zap,
  MessageCircle,
  Share2,
  Phone,
  Bot,
  Sparkles,
  Clock,
  Calendar,
  GitBranch,
  Split,
  AlertTriangle,
  AlertCircle,
  Settings,
  ListTodo,
} from "lucide-react";

interface ActionsLibraryProps {
  onAddBlock: (blockType: string) => void;
}

export default function ActionsLibrary({ onAddBlock }: ActionsLibraryProps) {
  const [openSections, setOpenSections] = useState<string[]>([
    "lead-management",
    "marketing",
  ]);

  const toggleSection = (section: string) => {
    setOpenSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    );
  };

  const actionCategories = [
    {
      id: "lead-management",
      name: "Lead Management Actions",
      actions: [
        { id: "add-tag", label: "Add Tag", icon: Tag },
        { id: "remove-tag", label: "Remove Tag", icon: Minus },
        { id: "move-stage", label: "Move to Pipeline Stage", icon: TrendingUp },
        { id: "assign-agent", label: "Assign to Agent", icon: UserPlus },
        { id: "create-task", label: "Create Task", icon: CheckSquare },
        { id: "send-notification", label: "Send Notification", icon: Bell },
        { id: "add-note", label: "Add Note", icon: StickyNote },
      ],
    },
    {
      id: "marketing",
      name: "Marketing Actions",
      actions: [
        { id: "send-email", label: "Send Email", icon: Mail },
        { id: "send-sms", label: "Send SMS", icon: MessageSquare },
        { id: "add-sequence", label: "Add to Email Sequence", icon: Send },
        { id: "add-funnel", label: "Add to Funnel Step", icon: Zap },
        { id: "trigger-ai", label: "Trigger AI Agent", icon: Bot },
        { id: "post-social", label: "Post to Social Calendar", icon: Share2 },
      ],
    },
    {
      id: "communication",
      name: "Communication / AI",
      actions: [
        { id: "voice-call", label: "Start Voice Call", icon: Phone },
        { id: "chat-sequence", label: "Start Chat Sequence", icon: MessageCircle },
        { id: "ai-reply", label: "AI Generated Reply", icon: Sparkles },
        { id: "ai-qualify", label: "AI Qualification Step", icon: Bot },
      ],
    },
    {
      id: "wait-logic",
      name: "Wait / Logic",
      actions: [
        { id: "wait", label: "Wait (Hours/Days)", icon: Clock },
        { id: "wait-date", label: "Wait until Date", icon: Calendar },
        { id: "wait-tag", label: "Wait until Tag Applied", icon: Tag },
        { id: "condition", label: "If / Else Condition", icon: GitBranch },
        { id: "ab-split", label: "Split A/B Test", icon: Split },
      ],
    },
    {
      id: "project",
      name: "Project / Cantiere",
      actions: [
        { id: "notify-dev", label: "Notify Developer", icon: AlertCircle },
        { id: "create-alert", label: "Create Alert", icon: AlertTriangle },
        { id: "change-status", label: "Change Cantiere Status", icon: Settings },
        { id: "add-todo", label: "Add To-Do", icon: ListTodo },
      ],
    },
  ];

  return (
    <div className="w-80 border-r bg-background">
      <div className="p-4 border-b">
        <h3 className="font-semibold text-foreground">Actions Library</h3>
        <p className="text-sm text-muted-foreground">
          Drag actions to the canvas
        </p>
      </div>
      <ScrollArea className="h-[calc(100vh-180px)]">
        <div className="p-4 space-y-2">
          {actionCategories.map((category) => (
            <Collapsible
              key={category.id}
              open={openSections.includes(category.id)}
              onOpenChange={() => toggleSection(category.id)}
            >
              <CollapsibleTrigger className="flex items-center justify-between w-full p-2 hover:bg-accent rounded-md">
                <span className="text-sm font-medium">{category.name}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    openSections.includes(category.id) ? "rotate-180" : ""
                  }`}
                />
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-1 pt-2">
                {category.actions.map((action) => {
                  const Icon = action.icon;
                  return (
                    <Button
                      key={action.id}
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start"
                      onClick={() => onAddBlock(action.id)}
                    >
                      <Icon className="h-4 w-4 mr-2 text-primary" />
                      {action.label}
                    </Button>
                  );
                })}
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
