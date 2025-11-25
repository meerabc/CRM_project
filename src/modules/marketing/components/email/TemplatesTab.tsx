import { Plus, MoreVertical, Mail } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type Template = {
  id: string;
  name: string;
  thumbnail: string;
  category: string;
};

const mockTemplates: Template[] = [
  {
    id: "1",
    name: "Modern Announcement",
    thumbnail: "/placeholder.svg",
    category: "announcement",
  },
  {
    id: "2",
    name: "Real Estate Update",
    thumbnail: "/placeholder.svg",
    category: "newsletter",
  },
  {
    id: "3",
    name: "Property Showcase",
    thumbnail: "/placeholder.svg",
    category: "showcase",
  },
  {
    id: "4",
    name: "Welcome Email",
    thumbnail: "/placeholder.svg",
    category: "welcome",
  },
  {
    id: "5",
    name: "Follow-Up Template",
    thumbnail: "/placeholder.svg",
    category: "follow-up",
  },
  {
    id: "6",
    name: "Event Invitation",
    thumbnail: "/placeholder.svg",
    category: "event",
  },
];

export default function TemplatesTab() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {/* Create New Template Card */}
      <Card className="border-dashed border-2 hover:border-primary transition-colors cursor-pointer">
        <CardContent className="flex flex-col items-center justify-center p-8 min-h-[280px]">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <Plus className="h-8 w-8 text-primary" />
          </div>
          <h3 className="font-semibold text-foreground">Create Template</h3>
          <p className="text-sm text-muted-foreground text-center mt-2">
            Start from scratch
          </p>
        </CardContent>
      </Card>

      {/* Template Cards */}
      {mockTemplates.map((template) => (
        <Card key={template.id} className="overflow-hidden hover:shadow-lg transition-shadow">
          <CardHeader className="p-0">
            <div className="h-40 bg-muted flex items-center justify-center">
              <Mail className="h-12 w-12 text-muted-foreground" />
            </div>
          </CardHeader>
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <CardTitle className="text-base">{template.name}</CardTitle>
                <p className="text-xs text-muted-foreground capitalize mt-1">
                  {template.category}
                </p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>Rename</DropdownMenuItem>
                  <DropdownMenuItem>Duplicate</DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive">
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </CardContent>
          <CardFooter className="p-4 pt-0">
            <Button variant="outline" className="w-full">
              Use Template
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
