import { useState } from "react";
import { Mail, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CampaignsTab from "@/modules/marketing/components/email/CampaignsTab";
import TemplatesTab from "@/modules/marketing/components/email/TemplatesTab";
import NurturingSequencesTab from "@/modules/marketing/components/email/NurturingSequencesTab";
import SettingsTab from "@/modules/marketing/components/email/SettingsTab";
import NewEmailModal from "@/modules/marketing/components/email/NewEmailModal";

export default function EmailCampaigns() {
  const [showNewEmailModal, setShowNewEmailModal] = useState(false);
  const [activeTab, setActiveTab] = useState("campaigns");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Mail className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Email Campaigns</h1>
          </div>
          <p className="text-muted-foreground mt-1">
            Create, schedule, and automate emails and nurturing sequences.
          </p>
        </div>
        <Button onClick={() => setShowNewEmailModal(true)}>
          <Plus className="h-4 w-4 mr-2" />
          New Email
        </Button>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="campaigns">Campaigns</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="sequences">Nurturing Sequences</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="campaigns" className="space-y-4">
          <CampaignsTab />
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <TemplatesTab />
        </TabsContent>

        <TabsContent value="sequences" className="space-y-4">
          <NurturingSequencesTab />
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <SettingsTab />
        </TabsContent>
      </Tabs>

      {/* New Email Modal */}
      <NewEmailModal open={showNewEmailModal} onOpenChange={setShowNewEmailModal} />
    </div>
  );
}
