import { Mail } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

type EmailTemplateSelectorProps = {
  selectedTemplate: string;
  onSelectTemplate: (template: string) => void;
};

const templates = [
  { id: "modern", name: "Modern Announcement", category: "announcement" },
  { id: "newsletter", name: "Real Estate Update", category: "newsletter" },
  { id: "showcase", name: "Property Showcase", category: "showcase" },
  { id: "welcome", name: "Welcome Email", category: "welcome" },
  { id: "blank", name: "Blank Template", category: "custom" },
];

export default function EmailTemplateSelector({
  selectedTemplate,
  onSelectTemplate,
}: EmailTemplateSelectorProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {templates.map((template) => (
        <Card
          key={template.id}
          className={`cursor-pointer transition-all hover:shadow-lg ${
            selectedTemplate === template.id
              ? "ring-2 ring-primary bg-accent/50"
              : "hover:bg-accent/20"
          }`}
          onClick={() => onSelectTemplate(template.id)}
        >
          <CardHeader className="p-0">
            <div className="h-32 bg-muted flex items-center justify-center">
              <Mail className="h-12 w-12 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="p-4">
            <div className="font-semibold text-foreground">{template.name}</div>
            <div className="text-xs text-muted-foreground capitalize mt-1">
              {template.category}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
