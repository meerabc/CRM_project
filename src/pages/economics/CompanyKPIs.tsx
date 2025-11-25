import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import PortfolioTab from "@/modules/economics/components/tabs/PortfolioTab";
import OperationsTab from "@/modules/economics/components/tabs/OperationsTab";
import CommercialTab from "@/modules/economics/components/tabs/CommercialTab";

export default function CompanyKPIs() {
  const [activeTab, setActiveTab] = useState("portfolio");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Company KPIs</h1>
        <p className="text-muted-foreground mt-2">
          Global performance overview across portfolio, operations and commercial/marketing.
        </p>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="portfolio">Portfolio & Investment</TabsTrigger>
          <TabsTrigger value="operations">Operations & Delivery</TabsTrigger>
          <TabsTrigger value="commercial">Commercial & Marketing</TabsTrigger>
        </TabsList>

        {/* Portfolio & Investment Tab */}
        <TabsContent value="portfolio" className="space-y-6">
          <PortfolioTab />
        </TabsContent>

        {/* Operations & Delivery Tab */}
        <TabsContent value="operations" className="space-y-6">
          <OperationsTab />
        </TabsContent>

        {/* Commercial & Marketing Tab */}
        <TabsContent value="commercial" className="space-y-6">
          <CommercialTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
