import { useState } from "react";
import {
  Type,
  AlignLeft,
  Image,
  Video,
  Square,
  Minus,
  Layout,
  Layers,
  Grid3x3,
  FileText,
  Home,
  Building2,
  Table,
  Sparkles,
  FormInput,
  MessageSquare,
  Bot,
  PlayCircle,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { ChevronDown } from "lucide-react";

type BlocksLibraryProps = {
  onAddBlock: (blockType: string) => void;
};

const blockCategories = [
  {
    name: "Structural Blocks",
    items: [
      { id: "section", label: "Section", icon: Layout },
      { id: "container", label: "Container", icon: Square },
      { id: "columns", label: "Columns", icon: Grid3x3 },
      { id: "hero", label: "Hero Block", icon: Layers },
      { id: "footer", label: "Footer", icon: AlignLeft },
    ],
  },
  {
    name: "Content Blocks",
    items: [
      { id: "heading", label: "Heading", icon: Type },
      { id: "paragraph", label: "Paragraph", icon: AlignLeft },
      { id: "image", label: "Image", icon: Image },
      { id: "gallery", label: "Gallery", icon: Grid3x3 },
      { id: "video", label: "Video Embed", icon: Video },
      { id: "button", label: "Button", icon: Square },
      { id: "divider", label: "Divider", icon: Minus },
    ],
  },
  {
    name: "Real Estate Blocks",
    items: [
      { id: "property-highlight", label: "Property Highlight", icon: Home },
      { id: "units-table", label: "Units Table", icon: Table },
      { id: "project-overview", label: "Project Overview", icon: Building2 },
      { id: "cta-block", label: "CTA Block", icon: Sparkles },
    ],
  },
  {
    name: "Lead Capture Blocks",
    items: [
      { id: "form-basic", label: "Basic Form", icon: FormInput },
      { id: "form-project", label: "Form + Project", icon: FileText },
      { id: "cta-banner", label: "CTA Banner", icon: MessageSquare },
      { id: "newsletter", label: "Newsletter Signup", icon: FormInput },
    ],
  },
  {
    name: "Integrations",
    items: [
      { id: "ai-agent", label: "AI Agent Widget", icon: Bot },
      { id: "chat-widget", label: "Chat Widget", icon: MessageSquare },
      { id: "video-reveal", label: "Video Reveal", icon: PlayCircle },
    ],
  },
];

export default function BlocksLibrary({ onAddBlock }: BlocksLibraryProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    "Structural Blocks": true,
    "Content Blocks": true,
  });

  const toggleSection = (name: string) => {
    setOpenSections((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <Card className="w-64 flex-shrink-0 border-r rounded-none">
      <div className="p-4 border-b">
        <h3 className="font-semibold text-foreground">Blocks Library</h3>
        <p className="text-xs text-muted-foreground mt-1">
          Drag blocks to the canvas
        </p>
      </div>
      <ScrollArea className="h-[calc(100vh-180px)]">
        <div className="p-2 space-y-2">
          {blockCategories.map((category) => (
            <Collapsible
              key={category.name}
              open={openSections[category.name]}
              onOpenChange={() => toggleSection(category.name)}
            >
              <CollapsibleTrigger className="flex items-center justify-between w-full p-2 hover:bg-accent rounded-lg transition-colors">
                <span className="text-sm font-semibold">{category.name}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    openSections[category.name] ? "rotate-180" : ""
                  }`}
                />
              </CollapsibleTrigger>
              <CollapsibleContent className="space-y-1 pt-1">
                {category.items.map((item) => (
                  <Button
                    key={item.id}
                    variant="ghost"
                    className="w-full justify-start"
                    size="sm"
                    onClick={() => onAddBlock(item.id)}
                  >
                    <item.icon className="h-4 w-4 mr-2" />
                    {item.label}
                  </Button>
                ))}
              </CollapsibleContent>
            </Collapsible>
          ))}
        </div>
      </ScrollArea>
    </Card>
  );
}
