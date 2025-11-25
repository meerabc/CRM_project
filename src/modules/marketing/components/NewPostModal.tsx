import { useState } from "react";
import { Sparkles, Upload, X } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Card } from "@/components/ui/card";
import { socialChannels } from "../data/socialCalendarData";

type NewPostModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function NewPostModal({ open, onOpenChange }: NewPostModalProps) {
  const [selectedChannels, setSelectedChannels] = useState<string[]>([]);
  const [postText, setPostText] = useState("");
  const [showAIPrompt, setShowAIPrompt] = useState(false);
  const [aiPrompt, setAiPrompt] = useState("");
  const [generatedText, setGeneratedText] = useState("");
  const [postDate, setPostDate] = useState("");
  const [postTime, setPostTime] = useState("");

  const toggleChannel = (channelId: string) => {
    setSelectedChannels((prev) =>
      prev.includes(channelId)
        ? prev.filter((id) => id !== channelId)
        : [...prev, channelId]
    );
  };

  const handleGenerateText = () => {
    // Placeholder AI generation - just for UI demonstration
    setGeneratedText(
      `✨ Generated content based on: "${aiPrompt}"\n\nDiscover exceptional living spaces that redefine luxury. Our latest project combines innovative design with sustainable practices. Experience the future of real estate development. 🏗️🌟\n\n#RealEstate #LuxuryLiving #Innovation`
    );
  };

  const handleUseGenerated = () => {
    setPostText(generatedText);
    setShowAIPrompt(false);
    setGeneratedText("");
    setAiPrompt("");
  };

  const handleSubmit = () => {
    // Placeholder submit logic
    console.log("Submitting post:", {
      channels: selectedChannels,
      text: postText,
      date: postDate,
      time: postTime,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New Post</DialogTitle>
          <DialogDescription>
            Schedule a new post across your connected social media channels.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Channel Selection */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Select Channels</Label>
            <div className="grid grid-cols-2 gap-3">
              {socialChannels.map((channel) => (
                <Card
                  key={channel.id}
                  className={`p-3 cursor-pointer transition-all ${
                    selectedChannels.includes(channel.id)
                      ? "ring-2 ring-primary bg-accent/50"
                      : "hover:bg-accent/20"
                  }`}
                  onClick={() => toggleChannel(channel.id)}
                >
                  <div className="flex items-center gap-3">
                    <Checkbox
                      checked={selectedChannels.includes(channel.id)}
                      onCheckedChange={() => toggleChannel(channel.id)}
                    />
                    <channel.icon className="h-5 w-5" style={{ color: channel.color }} />
                    <span className="font-medium">{channel.name}</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Post Text */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label className="text-base font-semibold">Post Content</Label>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAIPrompt(!showAIPrompt)}
              >
                <Sparkles className="h-4 w-4 mr-2" />
                Generate with AI
              </Button>
            </div>

            {showAIPrompt && (
              <Card className="p-4 space-y-3 bg-accent/20">
                <Label>Describe what you want to post</Label>
                <Input
                  placeholder="E.g., Announcement about our new luxury apartments..."
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                />
                <Button onClick={handleGenerateText} size="sm">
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
              placeholder="Write your post content here..."
              value={postText}
              onChange={(e) => setPostText(e.target.value)}
              rows={6}
            />
          </div>

          {/* Media Upload */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Media</Label>
            <Card className="border-dashed p-8">
              <div className="flex flex-col items-center gap-2 text-center">
                <Upload className="h-8 w-8 text-muted-foreground" />
                <div>
                  <p className="text-sm font-medium">Upload images or videos</p>
                  <p className="text-xs text-muted-foreground">PNG, JPG, MP4 up to 10MB</p>
                </div>
                <Button variant="outline" size="sm">
                  Choose Files
                </Button>
              </div>
            </Card>
          </div>

          {/* Scheduling */}
          <div className="space-y-3">
            <Label className="text-base font-semibold">Schedule</Label>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={postDate}
                  onChange={(e) => setPostDate(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="time">Time</Label>
                <Input
                  id="time"
                  type="time"
                  value={postTime}
                  onChange={(e) => setPostTime(e.target.value)}
                />
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <Button variant="outline" onClick={() => onOpenChange(false)} className="flex-1">
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              disabled={selectedChannels.length === 0 || !postText || !postDate || !postTime}
              className="flex-1"
            >
              Schedule Post
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
