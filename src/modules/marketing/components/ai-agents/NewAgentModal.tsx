import { useState } from "react";
import { Phone, MessageSquare, Sparkles } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import { useToast } from "@/hooks/use-toast";

interface NewAgentModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const personalityTemplates = [
  {
    id: "sales",
    name: "Real Estate Sales Assistant",
    description: "Focused on lead qualification and closing deals",
  },
  {
    id: "launch",
    name: "Property Launch Concierge",
    description: "Specialized in new development launches",
  },
  {
    id: "developer",
    name: "Developer Project Specialist",
    description: "Technical expertise on construction projects",
  },
  {
    id: "support",
    name: "Customer Support Agent",
    description: "Helpful and empathetic support assistant",
  },
  {
    id: "friendly",
    name: "Soft Skills Friendly Bot",
    description: "Warm, conversational, and approachable",
  },
  {
    id: "blank",
    name: "Blank Personality",
    description: "Start from scratch with custom prompts",
  },
];

export default function NewAgentModal({ open, onOpenChange }: NewAgentModalProps) {
  const [step, setStep] = useState(1);
  const [agentType, setAgentType] = useState<"voice" | "chat" | null>(null);
  const [agentName, setAgentName] = useState("");
  const [project, setProject] = useState("");
  const [objective, setObjective] = useState("");
  const [personality, setPersonality] = useState("");
  const [systemPrompt, setSystemPrompt] = useState("");
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleNext = () => {
    if (step < 5) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleCreate = () => {
    toast({
      title: "Agent Created",
      description: `${agentName} has been created successfully.`,
    });
    onOpenChange(false);
    navigate("/marketing/ai-agents/new-agent-id");
  };

  const generatePrompt = () => {
    setSystemPrompt(
      `You are a professional ${objective} assistant for a real estate company. Your goal is to help visitors by providing accurate information, answering questions, and guiding them through the process. Be professional, friendly, and helpful.`
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create New AI Agent - Step {step} of 5</DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Step 1: Agent Type */}
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-muted-foreground">
                Choose the type of agent you want to create
              </p>
              <div className="grid grid-cols-2 gap-4">
                <Card
                  className={`cursor-pointer transition-all ${
                    agentType === "voice"
                      ? "ring-2 ring-primary"
                      : "hover:shadow-md"
                  }`}
                  onClick={() => setAgentType("voice")}
                >
                  <CardContent className="p-6 flex flex-col items-center text-center space-y-3">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <Phone className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold">Voice Agent</h3>
                    <p className="text-sm text-muted-foreground">
                      Phone-based conversational AI for calls
                    </p>
                  </CardContent>
                </Card>
                <Card
                  className={`cursor-pointer transition-all ${
                    agentType === "chat"
                      ? "ring-2 ring-primary"
                      : "hover:shadow-md"
                  }`}
                  onClick={() => setAgentType("chat")}
                >
                  <CardContent className="p-6 flex flex-col items-center text-center space-y-3">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
                      <MessageSquare className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="font-semibold">Chat Agent</h3>
                    <p className="text-sm text-muted-foreground">
                      Web widget chat assistant for websites
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          )}

          {/* Step 2: Agent Details */}
          {step === 2 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="agent-name">Agent Name</Label>
                <Input
                  id="agent-name"
                  placeholder="e.g., Sales Assistant Bot"
                  value={agentName}
                  onChange={(e) => setAgentName(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="project">Associate to Project</Label>
                <Select value={project} onValueChange={setProject}>
                  <SelectTrigger id="project">
                    <SelectValue placeholder="Select a project" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">None</SelectItem>
                    <SelectItem value="vista-towers">Vista Towers</SelectItem>
                    <SelectItem value="riverside">Riverside Lofts</SelectItem>
                    <SelectItem value="garden-city">Garden City</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="objective">Primary Objective</Label>
                <Select value={objective} onValueChange={setObjective}>
                  <SelectTrigger id="objective">
                    <SelectValue placeholder="Select objective" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="lead-qualification">
                      Lead qualification
                    </SelectItem>
                    <SelectItem value="appointment-booking">
                      Appointment booking
                    </SelectItem>
                    <SelectItem value="support-replies">
                      Support replies
                    </SelectItem>
                    <SelectItem value="property-info">
                      Property info assistant
                    </SelectItem>
                    <SelectItem value="custom">Custom</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          {/* Step 3: Personality Template */}
          {step === 3 && (
            <div className="space-y-4">
              <p className="text-muted-foreground">
                Choose a base personality template for your agent
              </p>
              <div className="grid grid-cols-2 gap-3">
                {personalityTemplates.map((template) => (
                  <Card
                    key={template.id}
                    className={`cursor-pointer transition-all ${
                      personality === template.id
                        ? "ring-2 ring-primary"
                        : "hover:shadow-md"
                    }`}
                    onClick={() => setPersonality(template.id)}
                  >
                    <CardContent className="p-4">
                      <h4 className="font-semibold text-sm mb-1">
                        {template.name}
                      </h4>
                      <p className="text-xs text-muted-foreground">
                        {template.description}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {/* Step 4: System Prompt */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="system-prompt">System Prompt</Label>
                <Textarea
                  id="system-prompt"
                  placeholder="Define how your agent should behave..."
                  className="min-h-[200px]"
                  value={systemPrompt}
                  onChange={(e) => setSystemPrompt(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={generatePrompt}>
                  <Sparkles className="h-4 w-4 mr-2" />
                  Generate Prompt with AI
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setSystemPrompt(
                      "You are a professional real estate assistant..."
                    )
                  }
                >
                  Insert Best-Practice Template
                </Button>
              </div>
            </div>
          )}

          {/* Step 5: Channels & Settings */}
          {step === 5 && (
            <div className="space-y-4">
              <h3 className="font-semibold">Channel Configuration</h3>
              {agentType === "voice" ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      placeholder="Assign phone number"
                      disabled
                    />
                    <p className="text-xs text-muted-foreground">
                      Phone number will be assigned after creation
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="language">Language</Label>
                    <Select defaultValue="en">
                      <SelectTrigger id="language">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Spanish</SelectItem>
                        <SelectItem value="fr">French</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="greeting">Greeting Message</Label>
                    <Input
                      id="greeting"
                      placeholder="Hello, how can I help you today?"
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="primary-color">Primary Color</Label>
                    <Input id="primary-color" type="color" defaultValue="#000000" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="welcome-message">Welcome Message</Label>
                    <Input
                      id="welcome-message"
                      placeholder="Hi! How can I help you today?"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="position">Widget Position</Label>
                    <Select defaultValue="right">
                      <SelectTrigger id="position">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="left">Bottom Left</SelectItem>
                        <SelectItem value="right">Bottom Right</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between pt-4 border-t">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={step === 1}
            >
              Back
            </Button>
            {step < 5 ? (
              <Button onClick={handleNext} disabled={!agentType && step === 1}>
                Next
              </Button>
            ) : (
              <Button onClick={handleCreate}>Create Agent</Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}