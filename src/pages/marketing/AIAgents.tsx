import { useState } from "react";
import { Bot, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import AgentCard from "@/modules/marketing/components/ai-agents/AgentCard";
import NewAgentModal from "@/modules/marketing/components/ai-agents/NewAgentModal";
import { useToast } from "@/hooks/use-toast";

const mockAgents: Array<{
  id: string;
  name: string;
  type: "chat" | "voice";
  project?: string;
  status: "active" | "paused";
  conversations: number;
  lastActivity: string;
}> = [
  {
    id: "1",
    name: "Sales Assistant Bot",
    type: "chat",
    project: "Vista Towers",
    status: "active",
    conversations: 234,
    lastActivity: "2 hours ago",
  },
  {
    id: "2",
    name: "Property Info Voice Agent",
    type: "voice",
    project: "Riverside Lofts",
    status: "active",
    conversations: 156,
    lastActivity: "5 hours ago",
  },
  {
    id: "3",
    name: "Lead Qualification Bot",
    type: "chat",
    status: "paused",
    conversations: 89,
    lastActivity: "1 day ago",
  },
];

export default function AIAgents() {
  const [isNewAgentModalOpen, setIsNewAgentModalOpen] = useState(false);
  const [agents, setAgents] = useState(mockAgents);
  const { toast } = useToast();

  const handleEdit = (id: string) => {
    toast({ title: "Opening agent editor..." });
  };

  const handleDuplicate = (id: string) => {
    toast({ title: "Agent duplicated successfully" });
  };

  const handleViewLogs = (id: string) => {
    toast({ title: "Opening conversation logs..." });
  };

  const handleDisable = (id: string) => {
    const agent = agents.find((a) => a.id === id);
    if (agent) {
      const newStatus = agent.status === "active" ? "paused" : "active";
      setAgents(
        agents.map((a) => (a.id === id ? { ...a, status: newStatus } : a))
      );
      toast({
        title: `Agent ${newStatus === "active" ? "enabled" : "disabled"}`,
      });
    }
  };

  const handleDelete = (id: string) => {
    setAgents(agents.filter((a) => a.id !== id));
    toast({ title: "Agent deleted", variant: "destructive" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Bot className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">AI Agents</h1>
          </div>
          <p className="text-muted-foreground">
            Create and manage conversational and voice assistants.
          </p>
        </div>
        <Button onClick={() => setIsNewAgentModalOpen(true)}>
          + New Agent
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search agents..." className="pl-10" />
        </div>
      </div>

      {agents.length === 0 ? (
        <div className="text-center py-12">
          <Bot className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">No agents yet</h3>
          <p className="text-muted-foreground mb-4">
            Create your first AI Agent to automate lead conversations and support.
          </p>
          <Button onClick={() => setIsNewAgentModalOpen(true)}>
            Create Your First Agent
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          {agents.map((agent) => (
            <AgentCard
              key={agent.id}
              agent={agent}
              onEdit={handleEdit}
              onDuplicate={handleDuplicate}
              onViewLogs={handleViewLogs}
              onDisable={handleDisable}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}

      <NewAgentModal
        open={isNewAgentModalOpen}
        onOpenChange={setIsNewAgentModalOpen}
      />
    </div>
  );
}
