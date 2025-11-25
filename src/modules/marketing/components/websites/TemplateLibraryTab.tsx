import { useState } from "react";
import { Globe } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

type Template = {
  id: string;
  name: string;
  category: string;
  thumbnail: string;
};

const categories = [
  { id: "all", label: "All Templates" },
  { id: "project-launch", label: "Real Estate Project Launch" },
  { id: "property-listing", label: "Property Listing" },
  { id: "lead-capture", label: "Lead Capture" },
  { id: "event", label: "Event / Open House" },
  { id: "corporate", label: "Developer Corporate" },
  { id: "blank", label: "Blank Layout" },
];

const mockTemplates: Template[] = [
  { id: "1", name: "Luxury Project Launch", category: "project-launch", thumbnail: "/placeholder.svg" },
  { id: "2", name: "Modern Property Showcase", category: "property-listing", thumbnail: "/placeholder.svg" },
  { id: "3", name: "Lead Generation Form", category: "lead-capture", thumbnail: "/placeholder.svg" },
  { id: "4", name: "Open House Registration", category: "event", thumbnail: "/placeholder.svg" },
  { id: "5", name: "Developer Portfolio", category: "corporate", thumbnail: "/placeholder.svg" },
  { id: "6", name: "Apartment Listing", category: "property-listing", thumbnail: "/placeholder.svg" },
  { id: "7", name: "Virtual Tour Landing", category: "project-launch", thumbnail: "/placeholder.svg" },
  { id: "8", name: "Contact Us Page", category: "lead-capture", thumbnail: "/placeholder.svg" },
  { id: "9", name: "Blank Canvas", category: "blank", thumbnail: "/placeholder.svg" },
];

export default function TemplateLibraryTab() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredTemplates =
    selectedCategory === "all"
      ? mockTemplates
      : mockTemplates.filter((t) => t.category === selectedCategory);

  return (
    <div className="space-y-4">
      {/* Category Filters */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <Button
            key={category.id}
            variant={selectedCategory === category.id ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedCategory(category.id)}
          >
            {category.label}
          </Button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredTemplates.map((template) => (
          <Card key={template.id} className="overflow-hidden hover:shadow-lg transition-shadow">
            <CardHeader className="p-0">
              <div className="h-40 bg-muted flex items-center justify-center">
                <Globe className="h-12 w-12 text-muted-foreground" />
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <h3 className="font-semibold text-foreground">{template.name}</h3>
              <Badge variant="outline" className="mt-2 capitalize text-xs">
                {categories.find((c) => c.id === template.category)?.label}
              </Badge>
            </CardContent>
            <CardFooter className="p-4 pt-0">
              <Button className="w-full">Use Template</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
