import { useState } from "react";
import { ArrowLeft, Play, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { useNavigate, useParams } from "react-router-dom";
import ActionsLibrary from "@/modules/marketing/components/automations/ActionsLibrary";
import WorkflowCanvas from "@/modules/marketing/components/automations/WorkflowCanvas";
import BlockSettings from "@/modules/marketing/components/automations/BlockSettings";

export default function AutomationBuilder() {
  const navigate = useNavigate();
  const { automationId } = useParams();
  const [automationName, setAutomationName] = useState("New Lead Welcome Sequence");
  const [isActive, setIsActive] = useState(false);
  const [selectedBlock, setSelectedBlock] = useState<string | null>(null);
  
  const [blocks, setBlocks] = useState([
    {
      id: "trigger-1",
      type: "trigger",
      label: "When a new lead enters funnel 'Property Launch'",
    },
    {
      id: "action-1",
      type: "send-email",
      label: "Send Welcome Email",
      config: { template: "welcome", subject: "Welcome to our properties" },
    },
    {
      id: "action-2",
      type: "wait",
      label: "Wait 2 days",
      config: { duration: 2, unit: "days" },
    },
  ]);

  const handleAddBlock = (blockType: string) => {
    const newBlock: any = {
      id: `action-${Date.now()}`,
      type: blockType,
      label: getBlockLabel(blockType),
      config: {},
    };
    setBlocks([...blocks, newBlock]);
  };

  const handleDeleteBlock = (blockId: string) => {
    setBlocks(blocks.filter((b) => b.id !== blockId));
    if (selectedBlock === blockId) {
      setSelectedBlock(null);
    }
  };

  const handleUpdateBlock = (blockId: string, updates: any) => {
    setBlocks(
      blocks.map((b) =>
        b.id === blockId ? { ...b, ...updates } : b
      )
    );
  };

  const getBlockLabel = (type: string): string => {
    const labels: { [key: string]: string } = {
      "add-tag": "Add Tag",
      "remove-tag": "Remove Tag",
      "move-stage": "Move to Pipeline Stage",
      "assign-agent": "Assign to Agent",
      "create-task": "Create Task",
      "send-notification": "Send Notification",
      "add-note": "Add Note",
      "send-email": "Send Email",
      "send-sms": "Send SMS",
      "add-sequence": "Add to Email Sequence",
      "add-funnel": "Add to Funnel Step",
      "trigger-ai": "Trigger AI Agent",
      "post-social": "Post to Social Calendar",
      "voice-call": "Start Voice Call",
      "chat-sequence": "Start Chat Sequence",
      "ai-reply": "AI Generated Reply",
      "ai-qualify": "AI Qualification Step",
      "wait": "Wait",
      "wait-date": "Wait until Date",
      "wait-tag": "Wait until Tag Applied",
      "condition": "If / Else Condition",
      "ab-split": "Split A/B Test",
      "notify-dev": "Notify Developer",
      "create-alert": "Create Alert",
      "change-status": "Change Cantiere Status",
      "add-todo": "Add To-Do",
    };
    return labels[type] || type;
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Top Bar */}
      <div className="border-b bg-background p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/marketing/automations")}
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <input
              type="text"
              value={automationName}
              onChange={(e) => setAutomationName(e.target.value)}
              className="text-xl font-semibold bg-transparent border-none focus:outline-none focus:ring-0"
            />
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <Label htmlFor="active-toggle">Active</Label>
              <Switch
                id="active-toggle"
                checked={isActive}
                onCheckedChange={setIsActive}
              />
            </div>
            <Button variant="outline">Test</Button>
            <Button variant="outline">
              <Save className="h-4 w-4 mr-2" />
              Save
            </Button>
            <Button>
              <Play className="h-4 w-4 mr-2" />
              Activate
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Actions Library */}
        <ActionsLibrary onAddBlock={handleAddBlock} />

        {/* Center Canvas */}
        <WorkflowCanvas
          blocks={blocks}
          selectedBlock={selectedBlock}
          onSelectBlock={setSelectedBlock}
          onDeleteBlock={handleDeleteBlock}
          onAddBlock={handleAddBlock}
        />

        {/* Right Sidebar - Block Settings */}
        {selectedBlock && (
          <BlockSettings
            block={blocks.find((b) => b.id === selectedBlock)}
            onUpdate={(updates) => handleUpdateBlock(selectedBlock, updates)}
            onClose={() => setSelectedBlock(null)}
          />
        )}
      </div>
    </div>
  );
}
