import { useState } from "react";
import { Plus, Mail, Clock, Edit, MoreVertical } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import AddStepModal from "./AddStepModal";

type SequenceStep = {
  id: string;
  type: "email" | "delay";
  content?: string;
  templateName?: string;
  delayDays?: number;
  delayHours?: number;
};

type Sequence = {
  id: string;
  name: string;
  status: "active" | "draft" | "paused";
  contactsEnrolled?: number;
  openRate?: number;
  ctr?: number;
  unsubscribeRate?: number;
  steps: SequenceStep[];
};

const mockSequences: Sequence[] = [
  {
    id: "1",
    name: "Welcome Sequence",
    status: "active",
    contactsEnrolled: 245,
    openRate: 68.5,
    ctr: 12.3,
    unsubscribeRate: 0.8,
    steps: [
      { id: "s1", type: "email", templateName: "Welcome Email", content: "Welcome to our family!" },
      { id: "s2", type: "delay", delayDays: 2 },
      { id: "s3", type: "email", templateName: "Getting Started Guide", content: "Here's how to get started..." },
      { id: "s4", type: "delay", delayDays: 5 },
      { id: "s5", type: "email", templateName: "Special Offer", content: "Exclusive discount for you" },
    ],
  },
  {
    id: "2",
    name: "Lead Activation",
    status: "active",
    contactsEnrolled: 142,
    openRate: 54.2,
    ctr: 8.9,
    unsubscribeRate: 1.2,
    steps: [
      { id: "s6", type: "email", templateName: "Initial Contact", content: "Thank you for your interest" },
      { id: "s7", type: "delay", delayDays: 1 },
      { id: "s8", type: "email", templateName: "Follow-Up", content: "Just checking in..." },
    ],
  },
  {
    id: "3",
    name: "Post-Visit Follow-Up",
    status: "draft",
    steps: [
      { id: "s9", type: "email", templateName: "Thank You Visit", content: "Thanks for visiting!" },
      { id: "s10", type: "delay", delayDays: 3 },
      { id: "s11", type: "email", templateName: "Feedback Request", content: "We'd love your feedback" },
    ],
  },
];

export default function NurturingSequencesTab() {
  const [selectedSequence, setSelectedSequence] = useState<Sequence>(mockSequences[0]);
  const [showAddStepModal, setShowAddStepModal] = useState(false);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-500";
      case "draft":
        return "bg-gray-500";
      case "paused":
        return "bg-yellow-500";
      default:
        return "bg-gray-500";
    }
  };

  return (
    <div className="flex gap-6">
      {/* Left Sidebar - Sequences List */}
      <Card className="w-80 flex-shrink-0">
        <CardHeader className="border-b">
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">Sequences</CardTitle>
            <Button size="sm" variant="ghost">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </CardHeader>
        <ScrollArea className="h-[600px]">
          <div className="p-2 space-y-1">
            {mockSequences.map((sequence) => (
              <button
                key={sequence.id}
                onClick={() => setSelectedSequence(sequence)}
                className={`w-full text-left p-3 rounded-lg transition-colors ${
                  selectedSequence.id === sequence.id
                    ? "bg-accent text-accent-foreground"
                    : "hover:bg-muted"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="font-medium text-sm">{sequence.name}</div>
                    <div className="flex items-center gap-2 mt-1">
                      <div
                        className={`w-2 h-2 rounded-full ${getStatusColor(sequence.status)}`}
                      />
                      <span className="text-xs text-muted-foreground capitalize">
                        {sequence.status}
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>
      </Card>

      {/* Right Panel - Sequence Details */}
      <div className="flex-1 space-y-4">
        {/* Sequence Header */}
        <Card className="p-6">
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-2xl font-bold text-foreground">{selectedSequence.name}</h2>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
              <Badge variant="secondary" className={`mt-2 ${getStatusColor(selectedSequence.status)}`}>
                {selectedSequence.status}
              </Badge>
            </div>
          </div>

          {/* Stats */}
          {selectedSequence.status === "active" && (
            <div className="grid grid-cols-4 gap-4">
              <div>
                <div className="text-2xl font-bold text-foreground">
                  {selectedSequence.contactsEnrolled}
                </div>
                <div className="text-sm text-muted-foreground">Contacts Enrolled</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">
                  {selectedSequence.openRate}%
                </div>
                <div className="text-sm text-muted-foreground">Open Rate</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">
                  {selectedSequence.ctr}%
                </div>
                <div className="text-sm text-muted-foreground">CTR</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-foreground">
                  {selectedSequence.unsubscribeRate}%
                </div>
                <div className="text-sm text-muted-foreground">Unsubscribe</div>
              </div>
            </div>
          )}
        </Card>

        {/* Steps */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-foreground">Sequence Steps</h3>
            <Button onClick={() => setShowAddStepModal(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Step
            </Button>
          </div>

          <div className="space-y-4">
            {selectedSequence.steps.map((step, index) => (
              <div key={step.id}>
                {step.type === "email" ? (
                  <Card className="p-4 bg-accent/20 border-l-4 border-l-primary">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3">
                        <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Mail className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <div className="font-semibold text-foreground">
                            {step.templateName}
                          </div>
                          <div className="text-sm text-muted-foreground mt-1">
                            {step.content}
                          </div>
                          <div className="text-xs text-muted-foreground mt-2">
                            Step {index + 1}
                          </div>
                        </div>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>Edit</DropdownMenuItem>
                          <DropdownMenuItem>Duplicate</DropdownMenuItem>
                          <DropdownMenuItem className="text-destructive">
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </Card>
                ) : (
                  <Card className="p-4 bg-muted/30">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                        <Clock className="h-5 w-5 text-muted-foreground" />
                      </div>
                      <div>
                        <div className="font-medium text-foreground">
                          Wait{" "}
                          {step.delayDays && `${step.delayDays} day${step.delayDays > 1 ? "s" : ""}`}
                          {step.delayHours && ` ${step.delayHours} hour${step.delayHours > 1 ? "s" : ""}`}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          Delay before next step
                        </div>
                      </div>
                    </div>
                  </Card>
                )}
                {index < selectedSequence.steps.length - 1 && (
                  <div className="h-6 w-px bg-border ml-5" />
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Add Step Modal */}
      <AddStepModal open={showAddStepModal} onOpenChange={setShowAddStepModal} />
    </div>
  );
}
