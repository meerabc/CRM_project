import { useState } from "react";
import { Type, Image, Square, Minus, Link2, Share2, Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

type EmailEditorStepProps = {
  subject: string;
  content: string;
  onSubjectChange: (subject: string) => void;
  onContentChange: (content: string) => void;
};

const blocks = [
  { id: "text", label: "Text", icon: Type },
  { id: "image", label: "Image", icon: Image },
  { id: "button", label: "Button", icon: Square },
  { id: "divider", label: "Divider", icon: Minus },
  { id: "link", label: "Link", icon: Link2 },
  { id: "social", label: "Social", icon: Share2 },
];

export default function EmailEditorStep({
  subject,
  content,
  onSubjectChange,
  onContentChange,
}: EmailEditorStepProps) {
  const [showAI, setShowAI] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [generatedText, setGeneratedText] = useState("");

  const handleGenerateAI = () => {
    setGeneratedText(
      `🏠 Discover Your Dream Home\n\nWe're excited to present our latest luxury development in the heart of the city. Modern design meets exceptional quality in every detail.\n\nKey Features:\n✓ Premium location\n✓ Contemporary architecture\n✓ Smart home technology\n✓ Sustainable materials\n\nContact us today to schedule a private viewing.`
    );
  };

  const handleUseGenerated = () => {
    onContentChange(generatedText);
    setShowAI(false);
    setGeneratedText("");
    setAiPrompt("");
  };

  return (
    <div className="flex gap-6">
      {/* Left Sidebar - Blocks */}
      <Card className="w-48 p-4 flex-shrink-0">
        <div className="space-y-2">
          <Label className="text-sm font-semibold">Content Blocks</Label>
          <ScrollArea className="h-[400px]">
            <div className="space-y-2">
              {blocks.map((block) => (
                <Button
                  key={block.id}
                  variant="outline"
                  className="w-full justify-start"
                  size="sm"
                >
                  <block.icon className="h-4 w-4 mr-2" />
                  {block.label}
                </Button>
              ))}
            </div>
          </ScrollArea>
        </div>
      </Card>

      {/* Main Editor Area */}
      <div className="flex-1 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="subject">Email Subject</Label>
          <Input
            id="subject"
            placeholder="Enter email subject..."
            value={subject}
            onChange={(e) => onSubjectChange(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <Label htmlFor="content">Email Content</Label>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowAI(!showAI)}
            >
              <Sparkles className="h-4 w-4 mr-2" />
              AI Writing
            </Button>
          </div>

          {showAI && (
            <Card className="p-4 space-y-3 bg-accent/20">
              <Label>What would you like to write about?</Label>
              <Input
                placeholder="E.g., New luxury apartments in Milan city center..."
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
              />
              <Button onClick={handleGenerateAI} size="sm">
                Generate
              </Button>

              {generatedText && (
                <div className="space-y-2 mt-3 pt-3 border-t">
                  <Label className="text-sm text-muted-foreground">Generated Text:</Label>
                  <div className="bg-background rounded p-3 text-sm whitespace-pre-wrap">
                    {generatedText}
                  </div>
                  <Button onClick={handleUseGenerated} size="sm" className="w-full">
                    Use This Text
                  </Button>
                </div>
              )}
            </Card>
          )}

          <Textarea
            id="content"
            rows={12}
            placeholder="Write your email content here or use the blocks on the left..."
            value={content}
            onChange={(e) => onContentChange(e.target.value)}
          />
        </div>

        {/* Preview */}
        <Card className="p-6 bg-muted/30">
          <Label className="text-sm text-muted-foreground mb-3 block">Preview</Label>
          <div className="bg-background rounded-lg p-6 border">
            <h3 className="text-lg font-semibold mb-4">{subject || "Email Subject"}</h3>
            <div className="text-sm whitespace-pre-wrap">
              {content || "Your email content will appear here..."}
            </div>
          </div>
        </Card>
      </div>

      {/* Right Sidebar - Properties */}
      <Card className="w-64 p-4 flex-shrink-0">
        <div className="space-y-4">
          <div>
            <Label className="text-sm font-semibold">Block Properties</Label>
            <p className="text-xs text-muted-foreground mt-1">
              Select a block to edit its properties
            </p>
          </div>

          <div className="space-y-3">
            <div className="space-y-2">
              <Label className="text-xs">Font Size</Label>
              <Input type="number" placeholder="16" size={1} />
            </div>
            <div className="space-y-2">
              <Label className="text-xs">Text Color</Label>
              <Input type="color" defaultValue="#000000" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs">Background</Label>
              <Input type="color" defaultValue="#FFFFFF" />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
