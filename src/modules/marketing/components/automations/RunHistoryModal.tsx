import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
  } from "@/components/ui/dialog";
  import { Button } from "@/components/ui/button";
  import { Badge } from "@/components/ui/badge";
  import { ScrollArea } from "@/components/ui/scroll-area";
  import { CheckCircle, XCircle, Clock, Eye } from "lucide-react";
  import { useState } from "react";
  
  interface RunHistoryModalProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    automationId: string;
  }
  
  const mockRuns = [
    {
      id: "1",
      timestamp: "2024-01-15 14:32:15",
      lead: "Marco Rossi",
      project: "Residenza Aurora",
      status: "success" as const,
      duration: "2.3s",
    },
    {
      id: "2",
      timestamp: "2024-01-15 11:20:42",
      lead: "Laura Bianchi",
      project: "Torre Moderna",
      status: "success" as const,
      duration: "1.8s",
    },
    {
      id: "3",
      timestamp: "2024-01-15 09:15:33",
      lead: "Giuseppe Verdi",
      project: "Residenza Aurora",
      status: "failed" as const,
      duration: "0.5s",
    },
    {
      id: "4",
      timestamp: "2024-01-14 16:45:20",
      lead: "Anna Ferrari",
      project: null,
      status: "success" as const,
      duration: "3.1s",
    },
  ];
  
  export default function RunHistoryModal({
    open,
    onOpenChange,
    automationId,
  }: RunHistoryModalProps) {
    const [selectedRun, setSelectedRun] = useState<string | null>(null);
  
    const handleViewFlow = (runId: string) => {
      setSelectedRun(runId);
    };
  
    if (selectedRun) {
      return (
        <Dialog open={open} onOpenChange={onOpenChange}>
          <DialogContent className="max-w-3xl max-h-[80vh]">
            <DialogHeader>
              <DialogTitle>Run Flow Details</DialogTitle>
            </DialogHeader>
            <ScrollArea className="h-[60vh]">
              <div className="space-y-4 p-4">
                <div className="space-y-3">
                  {/* Flow visualization - read-only */}
                  <div className="rounded-lg border p-4 bg-accent/50">
                    <div className="flex items-center gap-3 mb-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="font-medium">Trigger: New Lead Created</p>
                        <p className="text-sm text-muted-foreground">Executed at 14:32:15</p>
                      </div>
                    </div>
                  </div>
  
                  <div className="flex justify-center">
                    <div className="w-0.5 h-8 bg-border" />
                  </div>
  
                  <div className="rounded-lg border p-4 bg-accent/50">
                    <div className="flex items-center gap-3 mb-3">
                      <CheckCircle className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="font-medium">Send Welcome Email</p>
                        <p className="text-sm text-muted-foreground">Completed in 1.2s</p>
                      </div>
                    </div>
                  </div>
  
                  <div className="flex justify-center">
                    <div className="w-0.5 h-8 bg-border" />
                  </div>
  
                  <div className="rounded-lg border p-4 bg-accent/50">
                    <div className="flex items-center gap-3 mb-3">
                      <Clock className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium">Wait 2 days</p>
                        <p className="text-sm text-muted-foreground">Scheduled for Jan 17</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollArea>
            <div className="flex justify-end">
              <Button onClick={() => setSelectedRun(null)}>Close</Button>
            </div>
          </DialogContent>
        </Dialog>
      );
    }
  
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-w-4xl max-h-[80vh]">
          <DialogHeader>
            <DialogTitle>Run History</DialogTitle>
          </DialogHeader>
  
          <ScrollArea className="h-[60vh]">
            <div className="space-y-2">
              {mockRuns.map((run) => (
                <div
                  key={run.id}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-accent/50 transition-colors"
                >
                  <div className="flex items-center gap-4 flex-1">
                    {run.status === "success" ? (
                      <CheckCircle className="h-5 w-5 text-green-600" />
                    ) : (
                      <XCircle className="h-5 w-5 text-red-600" />
                    )}
  
                    <div className="flex-1">
                      <p className="font-medium">{run.lead}</p>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span>{run.timestamp}</span>
                        {run.project && <span>• {run.project}</span>}
                        <span>• {run.duration}</span>
                      </div>
                    </div>
  
                    <Badge variant={run.status === "success" ? "default" : "destructive"}>
                      {run.status}
                    </Badge>
                  </div>
  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleViewFlow(run.id)}
                  >
                    <Eye className="h-4 w-4 mr-2" />
                    View Flow
                  </Button>
                </div>
              ))}
            </div>
          </ScrollArea>
        </DialogContent>
      </Dialog>
    );
  }
  