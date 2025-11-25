import { Plus, Trash2, GripVertical } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Block } from "@/pages/marketing/PageBuilder";

type BuilderCanvasProps = {
  blocks: Block[];
  selectedBlock: Block | null;
  onSelectBlock: (block: Block) => void;
  onUpdateBlock: (blockId: string, updates: Partial<Block>) => void;
  onDeleteBlock: (blockId: string) => void;
};

const BlockPreview = ({ block }: { block: Block }) => {
  switch (block.type) {
    case "hero":
      return (
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-12 text-center">
          <h1 className="text-4xl font-bold mb-4">
            {block.content?.heading || "Hero Heading"}
          </h1>
          <p className="text-lg text-muted-foreground">
            {block.content?.subheading || "Hero subheading text"}
          </p>
        </div>
      );
    case "heading":
      return (
        <h2 className="text-2xl font-bold">
          {block.content?.text || "Heading Text"}
        </h2>
      );
    case "paragraph":
      return (
        <p className="text-foreground">
          {block.content?.text || "Paragraph text goes here..."}
        </p>
      );
    case "button":
      return (
        <Button>{block.content?.label || "Button Label"}</Button>
      );
    case "image":
      return (
        <div className="w-full h-48 bg-muted flex items-center justify-center rounded">
          <span className="text-muted-foreground">Image Placeholder</span>
        </div>
      );
    case "property-highlight":
      return (
        <Card className="p-6">
          <h3 className="text-xl font-semibold mb-2">Property Name</h3>
          <p className="text-muted-foreground">Property details and highlights...</p>
        </Card>
      );
    case "units-table":
      return (
        <div className="border rounded p-4">
          <div className="font-semibold mb-2">Units Table</div>
          <div className="text-sm text-muted-foreground">Unit listings will appear here</div>
        </div>
      );
    case "form-basic":
      return (
        <Card className="p-6">
          <h3 className="text-lg font-semibold mb-4">Contact Form</h3>
          <div className="space-y-3">
            <div className="h-10 bg-muted rounded" />
            <div className="h-10 bg-muted rounded" />
            <Button className="w-full">Submit</Button>
          </div>
        </Card>
      );
    default:
      return (
        <div className="p-4 bg-muted/30 rounded">
          <div className="text-sm font-medium">{block.type}</div>
          <div className="text-xs text-muted-foreground">Block content</div>
        </div>
      );
  }
};

export default function BuilderCanvas({
  blocks,
  selectedBlock,
  onSelectBlock,
  onUpdateBlock,
  onDeleteBlock,
}: BuilderCanvasProps) {
  return (
    <div className="flex-1 bg-muted/20">
      <ScrollArea className="h-full">
        <div className="max-w-4xl mx-auto p-8 space-y-4">
          {blocks.length === 0 ? (
            <Card className="p-12">
              <div className="text-center space-y-4">
                <div className="h-16 w-16 rounded-full bg-muted mx-auto flex items-center justify-center">
                  <Plus className="h-8 w-8 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Empty Canvas</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Add blocks from the left sidebar to start building
                  </p>
                </div>
              </div>
            </Card>
          ) : (
            blocks.map((block) => (
              <div
                key={block.id}
                className={`group relative ${
                  selectedBlock?.id === block.id
                    ? "ring-2 ring-primary"
                    : "hover:ring-2 hover:ring-muted-foreground/30"
                } rounded-lg transition-all`}
                onClick={() => onSelectBlock(block)}
              >
                {/* Block Controls */}
                <div className="absolute -top-3 right-2 z-10 opacity-0 group-hover:opacity-100 transition-opacity flex gap-1">
                  <Button
                    variant="secondary"
                    size="icon"
                    className="h-6 w-6"
                  >
                    <GripVertical className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="destructive"
                    size="icon"
                    className="h-6 w-6"
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteBlock(block.id);
                    }}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>

                {/* Block Content */}
                <div className="p-4">
                  <BlockPreview block={block} />
                </div>

                {/* Add Block Below */}
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button variant="outline" size="sm" className="h-6 text-xs">
                    <Plus className="h-3 w-3 mr-1" />
                    Add Below
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>
      </ScrollArea>
    </div>
  );
}
