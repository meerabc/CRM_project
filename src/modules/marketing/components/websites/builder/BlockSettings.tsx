import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import type { Block } from "@/pages/marketing/PageBuilder";

type BlockSettingsProps = {
  selectedBlock: Block | null;
  onUpdateBlock: (blockId: string, updates: Partial<Block>) => void;
};

export default function BlockSettings({
  selectedBlock,
  onUpdateBlock,
}: BlockSettingsProps) {
  if (!selectedBlock) {
    return (
      <Card className="w-80 flex-shrink-0 border-l rounded-none">
        <div className="p-4">
          <h3 className="font-semibold text-foreground mb-2">Block Settings</h3>
          <p className="text-sm text-muted-foreground">
            Select a block to edit its properties
          </p>
        </div>
      </Card>
    );
  }

  const renderSettings = () => {
    switch (selectedBlock.type) {
      case "hero":
      case "heading":
      case "paragraph":
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="text">Text Content</Label>
              <Textarea
                id="text"
                rows={3}
                value={selectedBlock.content?.text || selectedBlock.content?.heading || ""}
                onChange={(e) =>
                  onUpdateBlock(selectedBlock.id, {
                    content: { ...selectedBlock.content, text: e.target.value, heading: e.target.value },
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="fontSize">Font Size</Label>
              <div className="flex gap-2">
                <Slider
                  id="fontSize"
                  defaultValue={[16]}
                  max={72}
                  min={12}
                  step={1}
                  className="flex-1"
                />
                <Input type="number" className="w-16" defaultValue={16} />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="weight">Font Weight</Label>
              <Select defaultValue="normal">
                <SelectTrigger id="weight">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="normal">Normal</SelectItem>
                  <SelectItem value="semibold">Semibold</SelectItem>
                  <SelectItem value="bold">Bold</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="align">Text Alignment</Label>
              <Select defaultValue="left">
                <SelectTrigger id="align">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="left">Left</SelectItem>
                  <SelectItem value="center">Center</SelectItem>
                  <SelectItem value="right">Right</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="color">Text Color</Label>
              <div className="flex gap-2">
                <Input type="color" className="w-16 h-10 p-1" defaultValue="#000000" />
                <Input defaultValue="#000000" />
              </div>
            </div>
          </>
        );

      case "button":
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="label">Button Label</Label>
              <Input
                id="label"
                value={selectedBlock.content?.label || ""}
                onChange={(e) =>
                  onUpdateBlock(selectedBlock.id, {
                    content: { ...selectedBlock.content, label: e.target.value },
                  })
                }
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="linkType">Link Type</Label>
              <Select defaultValue="url">
                <SelectTrigger id="linkType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="url">External URL</SelectItem>
                  <SelectItem value="funnel">Funnel Step</SelectItem>
                  <SelectItem value="form">Project Contact Form</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="style">Button Style</Label>
              <Select defaultValue="primary">
                <SelectTrigger id="style">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="primary">Primary</SelectItem>
                  <SelectItem value="outline">Outline</SelectItem>
                  <SelectItem value="ghost">Ghost</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        );

      case "image":
        return (
          <>
            <div className="space-y-2">
              <Label>Replace Image</Label>
              <Input type="file" accept="image/*" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cropMode">Crop Mode</Label>
              <Select defaultValue="cover">
                <SelectTrigger id="cropMode">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cover">Cover</SelectItem>
                  <SelectItem value="contain">Contain</SelectItem>
                  <SelectItem value="fill">Fill</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="rounded">Rounded Corners</Label>
              <Slider id="rounded" defaultValue={[0]} max={24} min={0} step={1} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="shadow">Shadow</Label>
              <Select defaultValue="none">
                <SelectTrigger id="shadow">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="none">None</SelectItem>
                  <SelectItem value="sm">Small</SelectItem>
                  <SelectItem value="md">Medium</SelectItem>
                  <SelectItem value="lg">Large</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        );

      case "form-basic":
      case "form-project":
        return (
          <>
            <div className="space-y-2">
              <Label>Form Fields</Label>
              <div className="space-y-1 text-sm">
                <div className="p-2 bg-muted rounded flex items-center justify-between">
                  <span>Name</span>
                  <Input type="checkbox" className="w-4 h-4" defaultChecked />
                </div>
                <div className="p-2 bg-muted rounded flex items-center justify-between">
                  <span>Email</span>
                  <Input type="checkbox" className="w-4 h-4" defaultChecked />
                </div>
                <div className="p-2 bg-muted rounded flex items-center justify-between">
                  <span>Phone</span>
                  <Input type="checkbox" className="w-4 h-4" defaultChecked />
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="successMsg">Success Message</Label>
              <Textarea
                id="successMsg"
                rows={2}
                placeholder="Thank you for contacting us!"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="connectTo">Connect To</Label>
              <Select defaultValue="pipeline">
                <SelectTrigger id="connectTo">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pipeline">Sales Pipeline</SelectItem>
                  <SelectItem value="funnel">Funnel</SelectItem>
                  <SelectItem value="project">Project Lead List</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        );

      case "property-highlight":
      case "units-table":
      case "project-overview":
        return (
          <>
            <div className="space-y-2">
              <Label htmlFor="project">Select Project</Label>
              <Select defaultValue="">
                <SelectTrigger id="project">
                  <SelectValue placeholder="Choose project..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="torre-milano">Torre Milano</SelectItem>
                  <SelectItem value="marina-bay">Marina Bay</SelectItem>
                  <SelectItem value="verde">Verde Residenze</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="displayMode">Display Mode</Label>
              <Select defaultValue="grid">
                <SelectTrigger id="displayMode">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="grid">Grid</SelectItem>
                  <SelectItem value="list">List</SelectItem>
                  <SelectItem value="table">Table</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </>
        );

      default:
        return (
          <p className="text-sm text-muted-foreground">
            No specific settings for this block type
          </p>
        );
    }
  };

  return (
    <Card className="w-80 flex-shrink-0 border-l rounded-none">
      <div className="p-4 border-b">
        <h3 className="font-semibold text-foreground">Block Settings</h3>
        <p className="text-xs text-muted-foreground mt-1 capitalize">
          {selectedBlock.type.replace("-", " ")}
        </p>
      </div>
      <ScrollArea className="h-[calc(100vh-180px)]">
        <div className="p-4 space-y-4">{renderSettings()}</div>
      </ScrollArea>
    </Card>
  );
}
