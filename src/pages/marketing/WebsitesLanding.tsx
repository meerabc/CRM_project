import { useState } from "react";
import { Globe, Plus, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import MyPagesTab from "@/modules/marketing/components/websites/MyPagesTab";
import TemplateLibraryTab from "@/modules/marketing/components/websites/TemplateLibraryTab";
import NewPageModal from "@/modules/marketing/components/websites/NewPageModal";
import RenderRequestModal from "@/components/shared/RenderRequestModal";

export default function WebsitesLanding() {
  const [showNewPageModal, setShowNewPageModal] = useState(false);
  const [activeTab, setActiveTab] = useState("my-pages");
  const [renderModalOpen, setRenderModalOpen] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Globe className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">Websites & Landing Pages</h1>
          </div>
          <p className="text-muted-foreground mt-1">
            Create landing pages and micro-sites for your real estate projects.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setRenderModalOpen(true)}>
            <Sparkles className="h-4 w-4 mr-2" />
            Order Render
          </Button>
          <Button onClick={() => setShowNewPageModal(true)}>
            <Plus className="h-4 w-4 mr-2" />
            New Page
          </Button>
        </div>
      </div>

      {/* Upsell Card */}
      <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
        <CardContent className="p-6">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="font-semibold text-lg flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Enhance Your Landing Pages with Premium Renders
              </h3>
              <p className="text-muted-foreground mt-2 text-sm">
                Add photorealistic renders to make your property listings stand out. Starting at €400/view.
              </p>
            </div>
            <Button onClick={() => setRenderModalOpen(true)} className="shrink-0">
              Order Render
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="my-pages">My Pages</TabsTrigger>
          <TabsTrigger value="templates">Template Library</TabsTrigger>
        </TabsList>

        <TabsContent value="my-pages" className="space-y-4">
          <MyPagesTab />
        </TabsContent>

        <TabsContent value="templates" className="space-y-4">
          <TemplateLibraryTab />
        </TabsContent>
      </Tabs>

      {/* New Page Modal */}
      <NewPageModal open={showNewPageModal} onOpenChange={setShowNewPageModal} />

      {/* Render Request Modal */}
      <RenderRequestModal 
        open={renderModalOpen} 
        onOpenChange={setRenderModalOpen}
        defaultContext="Landing page render request"
      />
    </div>
  );
}
