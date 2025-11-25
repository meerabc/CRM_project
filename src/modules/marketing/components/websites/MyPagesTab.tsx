import { useState } from "react";
import { MoreVertical, Globe, Eye, Edit, Copy, Upload, Trash2 } from "lucide-react";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useNavigate } from "react-router-dom";

type Page = {
  id: string;
  name: string;
  type: "landing" | "mini-site";
  project?: string;
  status: "draft" | "published";
  lastUpdated: string;
  thumbnail: string;
};

const mockPages: Page[] = [
  {
    id: "1",
    name: "Torre Milano Launch",
    type: "landing",
    project: "Torre Milano",
    status: "published",
    lastUpdated: "2025-11-15",
    thumbnail: "/placeholder.svg",
  },
  {
    id: "2",
    name: "Marina Bay Property Showcase",
    type: "mini-site",
    project: "Marina Bay",
    status: "draft",
    lastUpdated: "2025-11-12",
    thumbnail: "/placeholder.svg",
  },
  {
    id: "3",
    name: "Open House Registration",
    type: "landing",
    status: "published",
    lastUpdated: "2025-11-08",
    thumbnail: "/placeholder.svg",
  },
];

export default function MyPagesTab() {
  const navigate = useNavigate();
  const [pages] = useState<Page[]>(mockPages);

  const handleEditPage = (pageId: string) => {
    navigate(`/marketing/websites-landing/builder/${pageId}`);
  };

  if (pages.length === 0) {
    return (
      <Card className="p-12">
        <div className="flex flex-col items-center justify-center text-center space-y-4">
          <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center">
            <Globe className="h-12 w-12 text-muted-foreground" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">No pages yet</h3>
            <p className="text-muted-foreground mt-1">
              Create your first landing page or mini-site.
            </p>
          </div>
          <Button>Create Page</Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
      {pages.map((page) => (
        <Card key={page.id} className="overflow-hidden hover:shadow-lg transition-shadow">
          <CardHeader className="p-0">
            <div className="h-40 bg-muted flex items-center justify-center relative">
              <Globe className="h-12 w-12 text-muted-foreground" />
              {page.status === "published" && (
                <Badge className="absolute top-2 right-2 bg-green-500">Published</Badge>
              )}
              {page.status === "draft" && (
                <Badge className="absolute top-2 right-2 bg-gray-500">Draft</Badge>
              )}
            </div>
          </CardHeader>
          <CardContent className="p-4">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1">
                <h3 className="font-semibold text-foreground line-clamp-1">{page.name}</h3>
                <p className="text-xs text-muted-foreground capitalize mt-1">
                  {page.type.replace("-", " ")}
                </p>
              </div>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => handleEditPage(page.id)}>
                    <Edit className="h-4 w-4 mr-2" />
                    Edit
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Eye className="h-4 w-4 mr-2" />
                    Preview
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Copy className="h-4 w-4 mr-2" />
                    Duplicate
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  {page.status === "draft" ? (
                    <DropdownMenuItem>
                      <Upload className="h-4 w-4 mr-2" />
                      Publish
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem>
                      <Upload className="h-4 w-4 mr-2" />
                      Unpublish
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">
                    <Trash2 className="h-4 w-4 mr-2" />
                    Delete
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            {page.project && (
              <Badge variant="outline" className="mb-2">
                {page.project}
              </Badge>
            )}
            <p className="text-xs text-muted-foreground">
              Updated {new Date(page.lastUpdated).toLocaleDateString()}
            </p>
          </CardContent>
          <CardFooter className="p-4 pt-0 flex gap-2">
            <Button
              variant="outline"
              size="sm"
              className="flex-1"
              onClick={() => handleEditPage(page.id)}
            >
              <Edit className="h-3 w-3 mr-1" />
              Edit
            </Button>
            <Button variant="outline" size="sm" className="flex-1">
              <Eye className="h-3 w-3 mr-1" />
              Preview
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}
