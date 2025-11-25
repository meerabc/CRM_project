import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Plus, Trash2, Edit, Zap } from "lucide-react";

interface Block {
  id: string;
  type: string;
  label: string;
  config?: any;
}

interface WorkflowCanvasProps {
  blocks: Block[];
  selectedBlock: string | null;
  onSelectBlock: (blockId: string) => void;
  onDeleteBlock: (blockId: string) => void;
  onAddBlock: (blockType: string) => void;
}

export default function WorkflowCanvas({
  blocks,
  selectedBlock,
  onSelectBlock,
  onDeleteBlock,
  onAddBlock,
}: WorkflowCanvasProps) {
  return (
    <div className="flex-1 bg-muted/20">
      <ScrollArea className="h-full">
        <div className="p-8 max-w-3xl mx-auto">
          <div className="space-y-4">
            {blocks.map((block, index) => (
              <div key={block.id}>
                <Card
                  className={`p-6 cursor-pointer transition-all hover:shadow-md ${
                    selectedBlock === block.id
                      ? "ring-2 ring-primary"
                      : ""
                  }`}
                  onClick={() => onSelectBlock(block.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Zap className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-medium text-muted-foreground uppercase">
                            {block.type === "trigger" ? "Trigger" : "Action"}
                          </span>
                          {block.type !== "trigger" && (
                            <span className="text-xs text-muted-foreground">
                              #{index}
                            </span>
                          )}
                        </div>
                        <p className="font-medium text-foreground">
                          {block.label}
                        </p>
                        {block.config && Object.keys(block.config).length > 0 && (
                          <div className="mt-2 text-sm text-muted-foreground">
                            {block.config.template && (
                              <span>Template: {block.config.template}</span>
                            )}
                            {block.config.duration && (
                              <span>
                                Duration: {block.config.duration}{" "}
                                {block.config.unit}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectBlock(block.id);
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      {block.type !== "trigger" && (
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={(e) => {
                            e.stopPropagation();
                            onDeleteBlock(block.id);
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>

                {/* Connection Line */}
                {index < blocks.length - 1 && (
                  <div className="flex justify-center py-2">
                    <div className="w-0.5 h-8 bg-border" />
                  </div>
                )}

                {/* Add Action Button */}
                {block.type !== "trigger" && index < blocks.length - 1 && (
                  <div className="flex justify-center -my-6 relative z-10">
                    <Button
                      size="icon"
                      variant="outline"
                      className="rounded-full h-8 w-8 bg-background"
                      onClick={() => onAddBlock("send-email")}
                    >
                      <Plus className="h-4 w-4" />
                    </Button>
                  </div>
                )}
              </div>
            ))}

            {/* Final Add Button */}
            <div className="flex justify-center pt-4">
              <Button
                variant="outline"
                onClick={() => onAddBlock("send-email")}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Action
              </Button>
            </div>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}
