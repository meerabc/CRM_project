import { Sparkles } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { useState } from "react";

export default function BehaviorPromptTab() {
  const [systemPrompt, setSystemPrompt] = useState(
    "You are a professional real estate assistant..."
  );
  const [tone, setTone] = useState([50]);
  const [speed, setSpeed] = useState([50]);
  const [creativity, setCreativity] = useState([50]);

  return (
    <div className="grid grid-cols-2 gap-6">
      {/* Left Column */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>System Prompt</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              className="min-h-[300px]"
              value={systemPrompt}
              onChange={(e) => setSystemPrompt(e.target.value)}
            />
            <Button variant="outline" className="w-full">
              <Sparkles className="h-4 w-4 mr-2" />
              Generate with AI
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Personality Settings</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between">
                <Label>Tone</Label>
                <span className="text-sm text-muted-foreground">
                  {tone[0] < 33 ? "Formal" : tone[0] > 66 ? "Friendly" : "Balanced"}
                </span>
              </div>
              <Slider value={tone} onValueChange={setTone} max={100} step={1} />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Formal</span>
                <span>Friendly</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <Label>Response Speed</Label>
                <span className="text-sm text-muted-foreground">
                  {speed[0] < 33 ? "Slow" : speed[0] > 66 ? "Fast" : "Medium"}
                </span>
              </div>
              <Slider value={speed} onValueChange={setSpeed} max={100} step={1} />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Slow & Detailed</span>
                <span>Quick & Concise</span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <Label>Creativity</Label>
                <span className="text-sm text-muted-foreground">
                  {creativity[0] < 33 ? "Conservative" : creativity[0] > 66 ? "Creative" : "Balanced"}
                </span>
              </div>
              <Slider
                value={creativity}
                onValueChange={setCreativity}
                max={100}
                step={1}
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Conservative</span>
                <span>Creative</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Right Column */}
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>FAQ Auto-Suggestions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <div className="p-3 rounded-lg border hover:bg-accent cursor-pointer">
              <p className="font-medium text-sm">What are the available units?</p>
              <p className="text-xs text-muted-foreground mt-1">
                Responds with current unit availability
              </p>
            </div>
            <div className="p-3 rounded-lg border hover:bg-accent cursor-pointer">
              <p className="font-medium text-sm">What is the pricing?</p>
              <p className="text-xs text-muted-foreground mt-1">
                Shares pricing information and payment options
              </p>
            </div>
            <div className="p-3 rounded-lg border hover:bg-accent cursor-pointer">
              <p className="font-medium text-sm">How can I schedule a visit?</p>
              <p className="text-xs text-muted-foreground mt-1">
                Guides through appointment booking process
              </p>
            </div>
            <Button variant="outline" className="w-full">
              + Add Custom FAQ
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button variant="outline" className="w-full justify-start">
              Insert Property Sales Best Prompt
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Insert Lead Qualification Script
            </Button>
            <Button variant="outline" className="w-full justify-start">
              Insert Objection Handling Responses
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
