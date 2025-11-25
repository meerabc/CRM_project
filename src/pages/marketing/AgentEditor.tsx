import { useState } from "react";
import { ArrowLeft } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import OverviewTab from "@/modules/marketing/components/ai-agents/tabs/OverviewTab";
import BehaviorPromptTab from "@/modules/marketing/components/ai-agents/tabs/BehaviorPromptTab";
import TrainingDataTab from "@/modules/marketing/components/ai-agents/tabs/TrainingDataTab";
import IntegrationsTab from "@/modules/marketing/components/ai-agents/tabs/IntegrationsTab";
import ConversationLogsTab from "@/modules/marketing/components/ai-agents/tabs/ConversationLogsTab";
import AnalyticsTab from "@/modules/marketing/components/ai-agents/tabs/AnalyticsTab";
import SettingsTab from "@/modules/marketing/components/ai-agents/tabs/SettingsTab";

export default function AgentEditor() {
  const navigate = useNavigate();
  const { agentId } = useParams();
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate("/marketing/ai-agents")}
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Sales Assistant Bot
            </h1>
            <p className="text-muted-foreground">
              Configure and manage your AI agent
            </p>
          </div>
        </div>
        <Button>Save Changes</Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="behavior">Behavior & Prompt</TabsTrigger>
          <TabsTrigger value="training">Training Data</TabsTrigger>
          <TabsTrigger value="integrations">Integrations</TabsTrigger>
          <TabsTrigger value="logs">Conversation Logs</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="mt-6">
          <OverviewTab />
        </TabsContent>

        <TabsContent value="behavior" className="mt-6">
          <BehaviorPromptTab />
        </TabsContent>

        <TabsContent value="training" className="mt-6">
          <TrainingDataTab />
        </TabsContent>

        <TabsContent value="integrations" className="mt-6">
          <IntegrationsTab />
        </TabsContent>

        <TabsContent value="logs" className="mt-6">
          <ConversationLogsTab />
        </TabsContent>

        <TabsContent value="analytics" className="mt-6">
          <AnalyticsTab />
        </TabsContent>

        <TabsContent value="settings" className="mt-6">
          <SettingsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
