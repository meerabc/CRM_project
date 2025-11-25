import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ResourcesTab from "@/modules/economics/components/tabs/ResourcesTab";
import AllocationTab from "@/modules/economics/components/tabs/AllocationTab";
import ProductivityTab from "@/modules/economics/components/tabs/ProductivityTab";

export default function HRProductivity() {
  const [activeTab, setActiveTab] = useState("resources");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">HR & Productivity</h1>
        <p className="text-muted-foreground mt-2">
          Manage resources, project allocations, and productivity insights.
        </p>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="resources">Resources & Roles</TabsTrigger>
          <TabsTrigger value="allocation">Project Allocation</TabsTrigger>
          <TabsTrigger value="productivity">HR Productivity & Costs</TabsTrigger>
        </TabsList>

        {/* Resources & Roles Tab */}
        <TabsContent value="resources" className="space-y-6">
          <ResourcesTab />
        </TabsContent>

        {/* Project Allocation Tab */}
        <TabsContent value="allocation" className="space-y-6">
          <AllocationTab />
        </TabsContent>

        {/* HR Productivity & Costs Tab */}
        <TabsContent value="productivity" className="space-y-6">
          <ProductivityTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
