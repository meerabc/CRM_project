import { X, GripVertical } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import type { Block } from "@/pages/marketing/PageBuilder";

type PageStructureTreeProps = {
  blocks: Block[];
  selectedBlock: Block | null;
  onSelectBlock: (block: Block) => void;
  onClose: () => void;
};

export default function PageStructureTree({
  blocks,
  selectedBlock,
  onSelectBlock,
  onClose,
}: PageStructureTreeProps) {
  return (
    <Card className="border-t rounded-none">
      <div className="flex items-center justify-between p-4 border-b">
        <h3 className="font-semibold text-foreground">Page Structure</h3>
        <Button variant="ghost" size="icon" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>
      <ScrollArea className="h-48">
        <div className="p-2 space-y-1">
          {blocks.map((block, index) => (
            <button
              key={block.id}
              onClick={() => onSelectBlock(block)}
              className={`w-full flex items-center gap-2 p-2 rounded transition-colors ${
                selectedBlock?.id === block.id
                  ? "bg-accent text-accent-foreground"
                  : "hover:bg-muted"
              }`}
            >
              <GripVertical className="h-4 w-4 text-muted-foreground" />
              <span className="text-xs text-muted-foreground">{index + 1}</span>
              <span className="text-sm font-medium capitalize flex-1 text-left">
                {block.type.replace("-", " ")}
              </span>
            </button>
          ))}
        </div>
      </ScrollArea>
    </Card>
  );
}
